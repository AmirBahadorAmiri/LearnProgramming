using System;
using System.Diagnostics;
using System.IO;
using System.Net;
using System.Net.Sockets;
using System.Text;
using System.Threading;

class LocalServer
{
    static string rootDir;
    static string rootPrefix;

    static int Main(string[] args)
    {
        int port = 10800;
        bool fixedPort = true;
        bool openBrowser = true;
        for (int a = 0; a < args.Length; a++)
        {
            if (args[a] == "--no-open")
            {
                openBrowser = false;
                continue;
            }
            if (fixedPort || !int.TryParse(args[a], out port) || port < 1 || port > 65535)
            {
                Console.Error.WriteLine("Usage: StartServer.exe [port] [--no-open]");
                return 1;
            }
            fixedPort = true;
        }

        rootDir = Path.GetFullPath(AppDomain.CurrentDomain.BaseDirectory);
        if (!File.Exists(Path.Combine(rootDir, "index.html")))
        {
            Console.Error.WriteLine("index.html not found next to StartServer.exe.");
            Console.Error.WriteLine("Place StartServer.exe in the project root folder.");
            return 1;
        }
        rootPrefix = rootDir.EndsWith(Path.DirectorySeparatorChar.ToString()) ? rootDir : rootDir + Path.DirectorySeparatorChar;

        TcpListener ipv4 = null;
        TcpListener ipv6 = null;
        try
        {
            ipv4 = new TcpListener(IPAddress.Loopback, port);
            ipv4.Start();
        }
        catch (SocketException)
        {
            Console.Error.WriteLine("Port " + port + " is already in use.");
            return 1;
        }
        try
        {
            ipv6 = new TcpListener(IPAddress.IPv6Loopback, port);
            ipv6.Start();
        }
        catch (SocketException)
        {
            ipv6 = null;
        }

        string url = "http://localhost:" + port + "/";
        Console.WriteLine("Local server started: " + url);
        Console.WriteLine("Serving: " + rootDir);
        Console.WriteLine("Press Ctrl+C to stop.");

        if (openBrowser)
        {
            try
            {
                Process.Start(url);
            }
            catch
            {
                Console.WriteLine("Open this address in your browser: " + url);
            }
        }

        if (ipv6 != null)
        {
            Thread ipv6Thread = new Thread(delegate() { AcceptLoop(ipv6); });
            ipv6Thread.IsBackground = true;
            ipv6Thread.Start();
        }
        AcceptLoop(ipv4);
        return 0;
    }

    static void AcceptLoop(TcpListener listener)
    {
        while (true)
        {
            TcpClient client = listener.AcceptTcpClient();
            ThreadPool.QueueUserWorkItem(HandleClient, client);
        }
    }

    static void HandleClient(object state)
    {
        TcpClient client = (TcpClient)state;
        try
        {
            client.NoDelay = true;
            client.ReceiveTimeout = 5000;
            client.SendTimeout = 5000;
            using (client)
            using (NetworkStream stream = client.GetStream())
            using (StreamReader reader = new StreamReader(stream, Encoding.ASCII, false, 1024, true))
            {
                string requestLine = reader.ReadLine();
                if (string.IsNullOrEmpty(requestLine)) return;
                string header;
                while ((header = reader.ReadLine()) != null && header.Length > 0) { }

                string[] parts = requestLine.Split(' ');
                if (parts.Length < 2)
                {
                    SendText(stream, 400, "Bad Request", "Bad request");
                    return;
                }

                string method = parts[0];
                if (method != "GET" && method != "HEAD")
                {
                    SendText(stream, 405, "Method Not Allowed", "Method not allowed");
                    return;
                }

                string target = parts[1];
                int queryIndex = target.IndexOfAny(new[] { '?', '#' });
                if (queryIndex >= 0) target = target.Substring(0, queryIndex);

                string relative;
                try
                {
                    relative = Uri.UnescapeDataString(target).TrimStart('/', '\\');
                }
                catch
                {
                    SendText(stream, 400, "Bad Request", "Bad request");
                    return;
                }

                if (relative.IndexOf('\0') >= 0)
                {
                    SendText(stream, 400, "Bad Request", "Bad request");
                    return;
                }

                string fullPath = Path.GetFullPath(Path.Combine(rootPrefix, relative));
                if (!fullPath.Equals(rootDir, StringComparison.OrdinalIgnoreCase) &&
                    !fullPath.StartsWith(rootPrefix, StringComparison.OrdinalIgnoreCase))
                {
                    SendText(stream, 403, "Forbidden", "Forbidden");
                    return;
                }

                if (Directory.Exists(fullPath))
                {
                    fullPath = Path.Combine(fullPath, "index.html");
                }

                if (!File.Exists(fullPath))
                {
                    SendText(stream, 404, "Not Found", "Not found");
                    return;
                }

                byte[] body = File.ReadAllBytes(fullPath);
                string headers = "HTTP/1.1 200 OK\r\n" +
                    "Content-Type: " + GetContentType(fullPath) + "\r\n" +
                    "Content-Length: " + body.Length + "\r\n" +
                    "Cache-Control: no-cache\r\n" +
                    "Connection: close\r\n\r\n";
                byte[] head = Encoding.ASCII.GetBytes(headers);
                int bodyLength = method == "GET" ? body.Length : 0;
                byte[] response = new byte[head.Length + bodyLength];
                Buffer.BlockCopy(head, 0, response, 0, head.Length);
                if (bodyLength > 0) Buffer.BlockCopy(body, 0, response, head.Length, bodyLength);
                stream.Write(response, 0, response.Length);
            }
        }
        catch
        {
        }
    }

    static void SendText(NetworkStream stream, int status, string reason, string message)
    {
        byte[] body = Encoding.UTF8.GetBytes(message);
        string headers = "HTTP/1.1 " + status + " " + reason + "\r\n" +
            "Content-Type: text/plain; charset=utf-8\r\n" +
            "Content-Length: " + body.Length + "\r\n" +
            "Connection: close\r\n\r\n";
        byte[] head = Encoding.ASCII.GetBytes(headers);
        byte[] response = new byte[head.Length + body.Length];
        Buffer.BlockCopy(head, 0, response, 0, head.Length);
        Buffer.BlockCopy(body, 0, response, head.Length, body.Length);
        stream.Write(response, 0, response.Length);
    }

    static string GetContentType(string path)
    {
        switch (Path.GetExtension(path).ToLowerInvariant())
        {
            case ".html":
            case ".htm": return "text/html; charset=utf-8";
            case ".css": return "text/css; charset=utf-8";
            case ".js": return "application/javascript; charset=utf-8";
            case ".json":
            case ".map": return "application/json; charset=utf-8";
            case ".svg": return "image/svg+xml";
            case ".png": return "image/png";
            case ".jpg":
            case ".jpeg": return "image/jpeg";
            case ".gif": return "image/gif";
            case ".ico": return "image/x-icon";
            case ".woff2": return "font/woff2";
            case ".woff": return "font/woff";
            case ".txt": return "text/plain; charset=utf-8";
            case ".md": return "text/markdown; charset=utf-8";
            case ".xml": return "application/xml; charset=utf-8";
            default: return "application/octet-stream";
        }
    }
}
