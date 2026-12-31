(function () {
    const add = csharpGroup("41. Networking and HTTP Programming");

    add(906,
        "Networking in .NET",
        "در این درس «Networking in .NET» را بررسی می‌کنیم؛ C# ابزارهای قوی برای HTTP، Socket و شبکه فراهم می‌کند.",
        ["Networking in .NET: HttpClient برای درخواست‌های HTTP و مصرف APIها استاندارد است.", "Networking in .NET: TcpClient، UdpClient و Socket کنترل سطح پایین شبکه را می‌دهند.", "کاربرد عملی: HttpClient را reuse کنید و پاسخ‌ها را با status code بررسی نمایید."],
        "using System;\nusing System.Net;\nusing System.Net.Http;\n\nConsole.WriteLine($\"{IPAddress.Loopback} {IPAddress.IPv6Loopback}\");",
        "127.0.0.1 ::1",
        "از timeout و CancellationToken در همهٔ درخواست‌های شبکه استفاده کنید.",
        "csharp");

    add(907,
        "System.Net Namespace",
        "در این درس «System.Net Namespace» را بررسی می‌کنیم؛ C# ابزارهای قوی برای HTTP، Socket و شبکه فراهم می‌کند.",
        ["System.Net Namespace: HttpClient برای درخواست‌های HTTP و مصرف APIها استاندارد است.", "System.Net Namespace: TcpClient، UdpClient و Socket کنترل سطح پایین شبکه را می‌دهند.", "کاربرد عملی: HttpClient را reuse کنید و پاسخ‌ها را با status code بررسی نمایید."],
        "// Focus: System.Net Namespace\nusing System;\nusing System.Net;\nusing System.Net.Http;\n\nConsole.WriteLine($\"{IPAddress.Loopback} {IPAddress.IPv6Loopback}\");",
        "127.0.0.1 ::1",
        "از timeout و CancellationToken در همهٔ درخواست‌های شبکه استفاده کنید.",
        "csharp");

    add(908,
        "HttpClient",
        "در این درس «HttpClient» را بررسی می‌کنیم؛ C# ابزارهای قوی برای HTTP، Socket و شبکه فراهم می‌کند.",
        ["HttpClient: HttpClient برای درخواست‌های HTTP و مصرف APIها استاندارد است.", "HttpClient: TcpClient، UdpClient و Socket کنترل سطح پایین شبکه را می‌دهند.", "کاربرد عملی: HttpClient را reuse کنید و پاسخ‌ها را با status code بررسی نمایید."],
        "using System;\nusing System.Net;\nusing System.Net.Http;\n\nusing var client = new HttpClient();\nclient.BaseAddress = new Uri(\"https://example.com/\");\nConsole.WriteLine(client.BaseAddress);",
        "https://example.com/",
        "از timeout و CancellationToken در همهٔ درخواست‌های شبکه استفاده کنید.",
        "csharp");

    add(909,
        "HTTP Requests",
        "در این درس «HTTP Requests» را بررسی می‌کنیم؛ C# ابزارهای قوی برای HTTP، Socket و شبکه فراهم می‌کند.",
        ["HTTP Requests: HttpClient برای درخواست‌های HTTP و مصرف APIها استاندارد است.", "HTTP Requests: TcpClient، UdpClient و Socket کنترل سطح پایین شبکه را می‌دهند.", "کاربرد عملی: HttpClient را reuse کنید و پاسخ‌ها را با status code بررسی نمایید."],
        "using System;\nusing System.Net;\nusing System.Net.Http;\n\nusing var request = new HttpRequestMessage(HttpMethod.Get, \"https://example.com/api\");\nConsole.WriteLine($\"{request.Method} {request.RequestUri}\");",
        "GET https://example.com/api",
        "از timeout و CancellationToken در همهٔ درخواست‌های شبکه استفاده کنید.",
        "csharp");

    add(910,
        "HTTP Responses",
        "در این درس «HTTP Responses» را بررسی می‌کنیم؛ C# ابزارهای قوی برای HTTP، Socket و شبکه فراهم می‌کند.",
        ["HTTP Responses: HttpClient برای درخواست‌های HTTP و مصرف APIها استاندارد است.", "HTTP Responses: TcpClient، UdpClient و Socket کنترل سطح پایین شبکه را می‌دهند.", "کاربرد عملی: HttpClient را reuse کنید و پاسخ‌ها را با status code بررسی نمایید."],
        "using System;\nusing System.Net;\nusing System.Net.Http;\n\nusing var response = new HttpResponseMessage(HttpStatusCode.OK);\nresponse.Content = new StringContent(\"ok\");\nConsole.WriteLine($\"{response.StatusCode} {await response.Content.ReadAsStringAsync()}\");",
        "OK ok",
        "از timeout و CancellationToken در همهٔ درخواست‌های شبکه استفاده کنید.",
        "csharp");

    add(911,
        "GET Requests",
        "در این درس «GET Requests» را بررسی می‌کنیم؛ C# ابزارهای قوی برای HTTP، Socket و شبکه فراهم می‌کند.",
        ["GET Requests: HttpClient برای درخواست‌های HTTP و مصرف APIها استاندارد است.", "GET Requests: TcpClient، UdpClient و Socket کنترل سطح پایین شبکه را می‌دهند.", "کاربرد عملی: HttpClient را reuse کنید و پاسخ‌ها را با status code بررسی نمایید."],
        "using System;\nusing System.Net;\nusing System.Net.Http;\n\nusing var request = new HttpRequestMessage(HttpMethod.Get, \"https://example.com/items\");\nConsole.WriteLine($\"{request.Method} {request.RequestUri?.AbsolutePath}\");",
        "GET /items",
        "از timeout و CancellationToken در همهٔ درخواست‌های شبکه استفاده کنید.",
        "csharp");

    add(912,
        "POST Requests",
        "در این درس «POST Requests» را بررسی می‌کنیم؛ C# ابزارهای قوی برای HTTP، Socket و شبکه فراهم می‌کند.",
        ["POST Requests: HttpClient برای درخواست‌های HTTP و مصرف APIها استاندارد است.", "POST Requests: TcpClient، UdpClient و Socket کنترل سطح پایین شبکه را می‌دهند.", "کاربرد عملی: HttpClient را reuse کنید و پاسخ‌ها را با status code بررسی نمایید."],
        "using System;\nusing System.Net;\nusing System.Net.Http;\n\nusing var request = new HttpRequestMessage(HttpMethod.Post, \"https://example.com/items\");\nrequest.Content = new StringContent(\"{\\\"name\\\":\\\"book\\\"}\", System.Text.Encoding.UTF8, \"application/json\");\nConsole.WriteLine($\"{request.Method} {request.Content.Headers.ContentType}\");",
        "POST application/json; charset=utf-8",
        "از timeout و CancellationToken در همهٔ درخواست‌های شبکه استفاده کنید.",
        "csharp");

    add(913,
        "PUT and PATCH Requests",
        "در این درس «PUT and PATCH Requests» را بررسی می‌کنیم؛ C# ابزارهای قوی برای HTTP، Socket و شبکه فراهم می‌کند.",
        ["PUT and PATCH Requests: HttpClient برای درخواست‌های HTTP و مصرف APIها استاندارد است.", "PUT and PATCH Requests: TcpClient، UdpClient و Socket کنترل سطح پایین شبکه را می‌دهند.", "کاربرد عملی: HttpClient را reuse کنید و پاسخ‌ها را با status code بررسی نمایید."],
        "using System;\nusing System.Net;\nusing System.Net.Http;\n\nusing var put = new HttpRequestMessage(HttpMethod.Put, \"https://example.com/items/1\");\nusing var patch = new HttpRequestMessage(HttpMethod.Patch, \"https://example.com/items/1\");\nConsole.WriteLine($\"{put.Method} {patch.Method}\");",
        "PUT PATCH",
        "از timeout و CancellationToken در همهٔ درخواست‌های شبکه استفاده کنید.",
        "csharp");

    add(914,
        "DELETE Requests",
        "در این درس «DELETE Requests» را بررسی می‌کنیم؛ C# ابزارهای قوی برای HTTP، Socket و شبکه فراهم می‌کند.",
        ["DELETE Requests: HttpClient برای درخواست‌های HTTP و مصرف APIها استاندارد است.", "DELETE Requests: TcpClient، UdpClient و Socket کنترل سطح پایین شبکه را می‌دهند.", "کاربرد عملی: HttpClient را reuse کنید و پاسخ‌ها را با status code بررسی نمایید."],
        "using System;\nusing System.Net;\nusing System.Net.Http;\n\nusing var request = new HttpRequestMessage(HttpMethod.Delete, \"https://example.com/items/1\");\nConsole.WriteLine(request.Method);",
        "DELETE",
        "از timeout و CancellationToken در همهٔ درخواست‌های شبکه استفاده کنید.",
        "csharp");

    add(915,
        "Request Headers",
        "در این درس «Request Headers» را بررسی می‌کنیم؛ C# ابزارهای قوی برای HTTP، Socket و شبکه فراهم می‌کند.",
        ["Request Headers: HttpClient برای درخواست‌های HTTP و مصرف APIها استاندارد است.", "Request Headers: TcpClient، UdpClient و Socket کنترل سطح پایین شبکه را می‌دهند.", "کاربرد عملی: HttpClient را reuse کنید و پاسخ‌ها را با status code بررسی نمایید."],
        "using System;\nusing System.Linq;\nusing System.Net.Http;\n\nusing var request = new HttpRequestMessage(HttpMethod.Get, \"https://example.com/\");\nrequest.Headers.Add(\"X-Client\", \"CSharpCourse\");\nConsole.WriteLine(request.Headers.GetValues(\"X-Client\").First());",
        "CSharpCourse",
        "از timeout و CancellationToken در همهٔ درخواست‌های شبکه استفاده کنید.",
        "csharp");

    add(916,
        "Response Headers",
        "در این درس «Response Headers» را بررسی می‌کنیم؛ C# ابزارهای قوی برای HTTP، Socket و شبکه فراهم می‌کند.",
        ["Response Headers: HttpClient برای درخواست‌های HTTP و مصرف APIها استاندارد است.", "Response Headers: TcpClient، UdpClient و Socket کنترل سطح پایین شبکه را می‌دهند.", "کاربرد عملی: HttpClient را reuse کنید و پاسخ‌ها را با status code بررسی نمایید."],
        "using System;\nusing System.Linq;\nusing System.Net;\nusing System.Net.Http;\n\nusing var response = new HttpResponseMessage(HttpStatusCode.OK);\nresponse.Headers.Add(\"X-Trace\", \"abc123\");\nConsole.WriteLine(response.Headers.GetValues(\"X-Trace\").First());",
        "abc123",
        "از timeout و CancellationToken در همهٔ درخواست‌های شبکه استفاده کنید.",
        "csharp");

    add(917,
        "HTTP Status Codes",
        "در این درس «HTTP Status Codes» را بررسی می‌کنیم؛ C# ابزارهای قوی برای HTTP، Socket و شبکه فراهم می‌کند.",
        ["HTTP Status Codes: HttpClient برای درخواست‌های HTTP و مصرف APIها استاندارد است.", "HTTP Status Codes: TcpClient، UdpClient و Socket کنترل سطح پایین شبکه را می‌دهند.", "کاربرد عملی: HttpClient را reuse کنید و پاسخ‌ها را با status code بررسی نمایید."],
        "using System;\nusing System.Net;\nusing System.Net.Http;\n\nConsole.WriteLine($\"{(int)HttpStatusCode.OK} {HttpStatusCode.NotFound}\");",
        "200 NotFound",
        "از timeout و CancellationToken در همهٔ درخواست‌های شبکه استفاده کنید.",
        "csharp");

    add(918,
        "HttpRequestMessage",
        "در این درس «HttpRequestMessage» را بررسی می‌کنیم؛ C# ابزارهای قوی برای HTTP، Socket و شبکه فراهم می‌کند.",
        ["HttpRequestMessage: HttpClient برای درخواست‌های HTTP و مصرف APIها استاندارد است.", "HttpRequestMessage: TcpClient، UdpClient و Socket کنترل سطح پایین شبکه را می‌دهند.", "کاربرد عملی: HttpClient را reuse کنید و پاسخ‌ها را با status code بررسی نمایید."],
        "using System;\nusing System.Net;\nusing System.Net.Http;\n\nusing var request = new HttpRequestMessage(HttpMethod.Get, \"https://example.com/api/users\");\nrequest.Headers.Accept.ParseAdd(\"application/json\");\nConsole.WriteLine($\"{request.Method} {request.Headers.Accept}\");",
        "GET application/json",
        "از timeout و CancellationToken در همهٔ درخواست‌های شبکه استفاده کنید.",
        "csharp");

    add(919,
        "HttpResponseMessage",
        "در این درس «HttpResponseMessage» را بررسی می‌کنیم؛ C# ابزارهای قوی برای HTTP، Socket و شبکه فراهم می‌کند.",
        ["HttpResponseMessage: HttpClient برای درخواست‌های HTTP و مصرف APIها استاندارد است.", "HttpResponseMessage: TcpClient، UdpClient و Socket کنترل سطح پایین شبکه را می‌دهند.", "کاربرد عملی: HttpClient را reuse کنید و پاسخ‌ها را با status code بررسی نمایید."],
        "using System;\nusing System.Net;\nusing System.Net.Http;\n\nusing var response = new HttpResponseMessage(HttpStatusCode.Created);\nresponse.Content = new StringContent(\"{\\\"id\\\":10}\");\nConsole.WriteLine($\"{response.StatusCode} {await response.Content.ReadAsStringAsync()}\");",
        "Created {\"id\":10}",
        "از timeout و CancellationToken در همهٔ درخواست‌های شبکه استفاده کنید.",
        "csharp");

    add(920,
        "JSON APIs with HttpClient",
        "در این درس «JSON APIs with HttpClient» را بررسی می‌کنیم؛ C# ابزارهای قوی برای HTTP، Socket و شبکه فراهم می‌کند.",
        ["JSON APIs with HttpClient: HttpClient برای درخواست‌های HTTP و مصرف APIها استاندارد است.", "JSON APIs with HttpClient: TcpClient، UdpClient و Socket کنترل سطح پایین شبکه را می‌دهند.", "کاربرد عملی: HttpClient را reuse کنید و پاسخ‌ها را با status code بررسی نمایید."],
        "using System;\nusing System.Net;\nusing System.Net.Http;\nusing System.Text.Json;\n\nusing var client = new HttpClient();\nstring json = \"{\\\"id\\\":1,\\\"name\\\":\\\"Ali\\\"}\";\nusing var doc = JsonDocument.Parse(json);\nConsole.WriteLine($\"{doc.RootElement.GetProperty(\"id\").GetInt32()}:{doc.RootElement.GetProperty(\"name\").GetString()}\");",
        "1:Ali",
        "از timeout و CancellationToken در همهٔ درخواست‌های شبکه استفاده کنید.",
        "csharp");

    add(921,
        "Authentication and Authorization",
        "در این درس «Authentication and Authorization» را بررسی می‌کنیم؛ C# ابزارهای قوی برای HTTP، Socket و شبکه فراهم می‌کند.",
        ["Authentication and Authorization: HttpClient برای درخواست‌های HTTP و مصرف APIها استاندارد است.", "Authentication and Authorization: TcpClient، UdpClient و Socket کنترل سطح پایین شبکه را می‌دهند.", "کاربرد عملی: HttpClient را reuse کنید و پاسخ‌ها را با status code بررسی نمایید."],
        "using System;\nusing System.Net;\nusing System.Net.Http;\n\nusing var request = new HttpRequestMessage(HttpMethod.Get, \"https://example.com/secure\");\nrequest.Headers.Authorization = new System.Net.Http.Headers.AuthenticationHeaderValue(\"Bearer\", \"demo-token\");\nConsole.WriteLine(request.Headers.Authorization);",
        "Bearer demo-token",
        "از timeout و CancellationToken در همهٔ درخواست‌های شبکه استفاده کنید.",
        "csharp");

    add(922,
        "WebSockets",
        "در این درس «WebSockets» را بررسی می‌کنیم؛ C# ابزارهای قوی برای HTTP، Socket و شبکه فراهم می‌کند.",
        ["WebSockets: HttpClient برای درخواست‌های HTTP و مصرف APIها استاندارد است.", "WebSockets: TcpClient، UdpClient و Socket کنترل سطح پایین شبکه را می‌دهند.", "کاربرد عملی: HttpClient را reuse کنید و پاسخ‌ها را با status code بررسی نمایید."],
        "using System;\nusing System.Net.WebSockets;\n\nusing var socket = new System.Net.WebSockets.ClientWebSocket();\nConsole.WriteLine(socket.State);",
        "None",
        "از timeout و CancellationToken در همهٔ درخواست‌های شبکه استفاده کنید.",
        "csharp");

    add(923,
        "TCP Client and Server",
        "در این درس «TCP Client and Server» را بررسی می‌کنیم؛ C# ابزارهای قوی برای HTTP، Socket و شبکه فراهم می‌کند.",
        ["TCP Client and Server: HttpClient برای درخواست‌های HTTP و مصرف APIها استاندارد است.", "TCP Client and Server: TcpClient، UdpClient و Socket کنترل سطح پایین شبکه را می‌دهند.", "کاربرد عملی: HttpClient را reuse کنید و پاسخ‌ها را با status code بررسی نمایید."],
        "using System;\nusing System.Net;\nusing System.Net.Sockets;\n\nvar listener = new TcpListener(IPAddress.Loopback, 0);\nlistener.Start();\nvar endpoint = (IPEndPoint)listener.LocalEndpoint;\nusing var client = new TcpClient();\nConsole.WriteLine($\"{endpoint.Address} port>0={endpoint.Port > 0}\");\nlistener.Stop();",
        "127.0.0.1 port>0=True",
        "از timeout و CancellationToken در همهٔ درخواست‌های شبکه استفاده کنید.",
        "csharp");

    add(924,
        "UDP Communication",
        "در این درس «UDP Communication» را بررسی می‌کنیم؛ C# ابزارهای قوی برای HTTP، Socket و شبکه فراهم می‌کند.",
        ["UDP Communication: HttpClient برای درخواست‌های HTTP و مصرف APIها استاندارد است.", "UDP Communication: TcpClient، UdpClient و Socket کنترل سطح پایین شبکه را می‌دهند.", "کاربرد عملی: HttpClient را reuse کنید و پاسخ‌ها را با status code بررسی نمایید."],
        "using System;\nusing System.Net;\nusing System.Net.Sockets;\n\nusing var udp = new UdpClient(0);\nvar endpoint = (IPEndPoint)udp.Client.LocalEndPoint!;\nConsole.WriteLine(endpoint.Port > 0);",
        "True",
        "از timeout و CancellationToken در همهٔ درخواست‌های شبکه استفاده کنید.",
        "csharp");

    add(925,
        "Network Streams",
        "در این درس «Network Streams» را بررسی می‌کنیم؛ C# ابزارهای قوی برای HTTP، Socket و شبکه فراهم می‌کند.",
        ["Network Streams: HttpClient برای درخواست‌های HTTP و مصرف APIها استاندارد است.", "Network Streams: TcpClient، UdpClient و Socket کنترل سطح پایین شبکه را می‌دهند.", "کاربرد عملی: HttpClient را reuse کنید و پاسخ‌ها را با status code بررسی نمایید."],
        "using System;\n\n// NetworkStream carries bytes over a connected socket.\n// var stream = tcpClient.GetStream();\nConsole.WriteLine(\"NetworkStream supports asynchronous ReadAsync and WriteAsync.\");",
        "NetworkStream supports asynchronous ReadAsync and WriteAsync.",
        "از timeout و CancellationToken در همهٔ درخواست‌های شبکه استفاده کنید.",
        "csharp");

    add(926,
        "Socket Programming",
        "در این درس «Socket Programming» را بررسی می‌کنیم؛ C# ابزارهای قوی برای HTTP، Socket و شبکه فراهم می‌کند.",
        ["Socket Programming: HttpClient برای درخواست‌های HTTP و مصرف APIها استاندارد است.", "Socket Programming: TcpClient، UdpClient و Socket کنترل سطح پایین شبکه را می‌دهند.", "کاربرد عملی: HttpClient را reuse کنید و پاسخ‌ها را با status code بررسی نمایید."],
        "using System;\nusing System.Net;\nusing System.Net.Sockets;\n\nusing var socket = new Socket(AddressFamily.InterNetwork, SocketType.Stream, ProtocolType.Tcp);\nConsole.WriteLine($\"{socket.AddressFamily} {socket.SocketType}\");",
        "InterNetwork Stream",
        "از timeout و CancellationToken در همهٔ درخواست‌های شبکه استفاده کنید.",
        "csharp");

})();
