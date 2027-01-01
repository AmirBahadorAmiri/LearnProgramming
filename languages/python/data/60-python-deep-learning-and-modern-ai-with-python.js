(function () {
    const add = pythonGroup("60. Python Deep Learning and Modern AI with Python");

    add(1771,
        "Deep Learning Fundamentals",
        "در این درس موضوع «Deep Learning Fundamentals» را در بخش «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Deep Learning Fundamentals: جایگاه و کاربرد این موضوع را در «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» تشخیص دهید.", "Deep Learning Fundamentals: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: شبکه‌های عصبی، TensorFlow، PyTorch و NLP را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import numpy as np\n\ndef step(values, weights, bias):\n    return 1 if np.dot(values, weights) + bias > 0 else 0\n\nprint(step([1, 0], [1, 1], -0.5))\nprint(step([0, 1], [1, 1], -1.5))",
        "خروجی نمونه:\n1\n0",
        "مدل را ارزیابی، مستند و مسئولانه استفاده کنید؛ حفظ حریم خصوصی و سوگیری را جدی بگیرید.",
        "python");

    add(1772,
        "Neural Networks",
        "در این درس موضوع «Neural Networks» را در بخش «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Neural Networks: جایگاه و کاربرد این موضوع را در «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» تشخیص دهید.", "Neural Networks: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: شبکه‌های عصبی، TensorFlow، PyTorch و NLP را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import numpy as np\n\ndef step(values, weights, bias):\n    return 1 if np.dot(values, weights) + bias > 0 else 0\n\nprint(step([1, 0], [1, 1], -0.5))\nprint(step([0, 1], [1, 1], -1.5))",
        "خروجی نمونه:\n1\n0",
        "مدل را ارزیابی، مستند و مسئولانه استفاده کنید؛ حفظ حریم خصوصی و سوگیری را جدی بگیرید.",
        "python");

    add(1773,
        "Perceptrons",
        "در این درس موضوع «Perceptrons» را در بخش «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Perceptrons: جایگاه و کاربرد این موضوع را در «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» تشخیص دهید.", "Perceptrons: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: شبکه‌های عصبی، TensorFlow، PyTorch و NLP را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import numpy as np\n\ndef step(values, weights, bias):\n    return 1 if np.dot(values, weights) + bias > 0 else 0\n\nprint(step([1, 0], [1, 1], -0.5))\nprint(step([0, 1], [1, 1], -1.5))",
        "خروجی نمونه:\n1\n0",
        "مدل را ارزیابی، مستند و مسئولانه استفاده کنید؛ حفظ حریم خصوصی و سوگیری را جدی بگیرید.",
        "python");

    add(1774,
        "Activation Functions",
        "در این درس موضوع «Activation Functions» را در بخش «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Activation Functions: جایگاه و کاربرد این موضوع را در «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» تشخیص دهید.", "Activation Functions: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: شبکه‌های عصبی، TensorFlow، PyTorch و NLP را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import numpy as np\n\ndef sigmoid(x):\n    return 1 / (1 + np.exp(-x))\n\ndef relu(x):\n    return np.maximum(0, x)\n\nvalues = np.array([-1.0, 0.0, 1.0])\nprint(np.round(sigmoid(values), 3))\nprint(relu(np.array([-2, 0, 3])))\nprint(np.round(np.tanh(values), 3))",
        "خروجی نمونه:\n[0.269 0.5   0.731]\n[0 0 3]\n[-0.762  0.     0.762]",
        "مدل را ارزیابی، مستند و مسئولانه استفاده کنید؛ حفظ حریم خصوصی و سوگیری را جدی بگیرید.",
        "python");

    add(1775,
        "Loss Functions",
        "در این درس موضوع «Loss Functions» را در بخش «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Loss Functions: جایگاه و کاربرد این موضوع را در «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» تشخیص دهید.", "Loss Functions: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: شبکه‌های عصبی، TensorFlow، PyTorch و NLP را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import numpy as np\n\ny = np.array([1, 0, 1])\npred = np.array([0.9, 0.2, 0.8])\nmse = np.mean((pred - y) ** 2)\neps = 1e-9\ncross = -np.mean(y * np.log(pred + eps) + (1 - y) * np.log(1 - pred + eps))\nprint(round(float(mse), 4), round(float(cross), 4))",
        "خروجی نمونه:\n0.03 0.1839",
        "مدل را ارزیابی، مستند و مسئولانه استفاده کنید؛ حفظ حریم خصوصی و سوگیری را جدی بگیرید.",
        "python");

    add(1776,
        "Gradient Descent",
        "در این درس موضوع «Gradient Descent» را در بخش «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Gradient Descent: جایگاه و کاربرد این موضوع را در «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» تشخیص دهید.", "Gradient Descent: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: شبکه‌های عصبی، TensorFlow، PyTorch و NLP را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import numpy as np\n\nx = np.array([1, 2, 3], dtype=float)\ny = np.array([3, 5, 7], dtype=float)\nw, b = 0.0, 0.0\nlearning_rate = 0.1\nfor epoch in range(500):\n    pred = w * x + b\n    error = pred - y\n    w -= learning_rate * (2 / len(x)) * np.dot(error, x)\n    b -= learning_rate * (2 / len(x)) * np.sum(error)\nprint(round(float(w), 2), round(float(b), 2))\n# Optimizers such as SGD, Adam and RMSprop update w and b with the same idea.",
        "خروجی نمونه:\n2.0 1.0",
        "مدل را ارزیابی، مستند و مسئولانه استفاده کنید؛ حفظ حریم خصوصی و سوگیری را جدی بگیرید.",
        "python");

    add(1777,
        "Backpropagation",
        "در این درس موضوع «Backpropagation» را در بخش «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Backpropagation: جایگاه و کاربرد این موضوع را در «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» تشخیص دهید.", "Backpropagation: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: شبکه‌های عصبی، TensorFlow، PyTorch و NLP را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import numpy as np\n\nx = np.array([1, 2, 3], dtype=float)\ny = np.array([3, 5, 7], dtype=float)\nw, b = 0.0, 0.0\nlearning_rate = 0.1\nfor epoch in range(500):\n    pred = w * x + b\n    error = pred - y\n    w -= learning_rate * (2 / len(x)) * np.dot(error, x)\n    b -= learning_rate * (2 / len(x)) * np.sum(error)\nprint(round(float(w), 2), round(float(b), 2))\n# Optimizers such as SGD, Adam and RMSprop update w and b with the same idea.",
        "خروجی نمونه:\n2.0 1.0",
        "مدل را ارزیابی، مستند و مسئولانه استفاده کنید؛ حفظ حریم خصوصی و سوگیری را جدی بگیرید.",
        "python");

    add(1778,
        "Optimization Algorithms",
        "در این درس موضوع «Optimization Algorithms» را در بخش «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Optimization Algorithms: جایگاه و کاربرد این موضوع را در «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» تشخیص دهید.", "Optimization Algorithms: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: شبکه‌های عصبی، TensorFlow، PyTorch و NLP را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import numpy as np\n\nx = np.array([1, 2, 3], dtype=float)\ny = np.array([3, 5, 7], dtype=float)\nw, b = 0.0, 0.0\nlearning_rate = 0.1\nfor epoch in range(500):\n    pred = w * x + b\n    error = pred - y\n    w -= learning_rate * (2 / len(x)) * np.dot(error, x)\n    b -= learning_rate * (2 / len(x)) * np.sum(error)\nprint(round(float(w), 2), round(float(b), 2))\n# Optimizers such as SGD, Adam and RMSprop update w and b with the same idea.",
        "خروجی نمونه:\n2.0 1.0",
        "مدل را ارزیابی، مستند و مسئولانه استفاده کنید؛ حفظ حریم خصوصی و سوگیری را جدی بگیرید.",
        "python");

    add(1779,
        "Tensor Operations",
        "در این درس موضوع «Tensor Operations» را در بخش «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Tensor Operations: جایگاه و کاربرد این موضوع را در «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» تشخیص دهید.", "Tensor Operations: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: شبکه‌های عصبی، TensorFlow، PyTorch و NLP را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import numpy as np\n\na = np.array([[1, 2], [3, 4]])\nb = np.array([[5, 6], [7, 8]])\nprint(a @ b)\nprint(a.T)\nprint(a.shape, a.dtype)",
        "خروجی نمونه:\n[[19 22]\n [43 50]]\n[[1 3]\n [2 4]]\n(2, 2) int64",
        "مدل را ارزیابی، مستند و مسئولانه استفاده کنید؛ حفظ حریم خصوصی و سوگیری را جدی بگیرید.",
        "python");

    add(1780,
        "TensorFlow",
        "در این درس موضوع «TensorFlow» را در بخش «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["TensorFlow: جایگاه و کاربرد این موضوع را در «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» تشخیص دهید.", "TensorFlow: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: شبکه‌های عصبی، TensorFlow، PyTorch و NLP را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import tensorflow as tf\n\na = tf.constant([[1, 2], [3, 4]])\nprint(tf.matmul(a, a).numpy())\nprint(tf.reduce_sum(a).numpy())",
        "خروجی نمونه:\n[[ 7 10]\n [15 22]]\n10",
        "مدل را ارزیابی، مستند و مسئولانه استفاده کنید؛ حفظ حریم خصوصی و سوگیری را جدی بگیرید.",
        "python");

    add(1781,
        "Keras",
        "در این درس موضوع «Keras» را در بخش «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Keras: جایگاه و کاربرد این موضوع را در «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» تشخیص دهید.", "Keras: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: شبکه‌های عصبی، TensorFlow، PyTorch و NLP را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from tensorflow import keras\n\nmodel = keras.Sequential([\n    keras.Input(shape=(4,)),\n    keras.layers.Dense(8, activation=\"relu\"),\n    keras.layers.Dense(1, activation=\"sigmoid\"),\n])\nprint(model.output_shape)",
        "خروجی نمونه:\n(None, 1)",
        "مدل را ارزیابی، مستند و مسئولانه استفاده کنید؛ حفظ حریم خصوصی و سوگیری را جدی بگیرید.",
        "python");

    add(1782,
        "PyTorch",
        "در این درس موضوع «PyTorch» را در بخش «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["PyTorch: جایگاه و کاربرد این موضوع را در «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» تشخیص دهید.", "PyTorch: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: شبکه‌های عصبی، TensorFlow، PyTorch و NLP را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import torch\n\nx = torch.tensor([1.0, 2.0, 3.0])\nlayer = torch.nn.Linear(3, 1)\nprint(x.shape)\nprint(layer(x).shape)",
        "خروجی نمونه:\ntorch.Size([3])\ntorch.Size([1])",
        "مدل را ارزیابی، مستند و مسئولانه استفاده کنید؛ حفظ حریم خصوصی و سوگیری را جدی بگیرید.",
        "python");

    add(1783,
        "Model Training",
        "در این درس موضوع «Model Training» را در بخش «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Model Training: جایگاه و کاربرد این موضوع را در «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» تشخیص دهید.", "Model Training: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: شبکه‌های عصبی، TensorFlow، PyTorch و NLP را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import numpy as np\nfrom tensorflow import keras\n\nx = np.array([[0.0], [1.0], [2.0], [3.0]])\ny = np.array([[0.0], [0.0], [1.0], [1.0]])\nmodel = keras.Sequential([keras.Input(shape=(1,)), keras.layers.Dense(1, activation=\"sigmoid\")])\nmodel.compile(optimizer=\"sgd\", loss=\"binary_crossentropy\", metrics=[\"accuracy\"])\nmodel.fit(x, y, epochs=5, verbose=0)\nprint(\"training finished\")",
        "خروجی نمونه:\ntraining finished",
        "مدل را ارزیابی، مستند و مسئولانه استفاده کنید؛ حفظ حریم خصوصی و سوگیری را جدی بگیرید.",
        "python");

    add(1784,
        "Model Evaluation",
        "در این درس موضوع «Model Evaluation» را در بخش «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Model Evaluation: جایگاه و کاربرد این موضوع را در «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» تشخیص دهید.", "Model Evaluation: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: شبکه‌های عصبی، TensorFlow، PyTorch و NLP را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from sklearn.metrics import accuracy_score\n\ny_true = [0, 1, 1, 0, 1]\ny_pred = [0, 1, 0, 0, 1]\nprint(round(accuracy_score(y_true, y_pred), 2))",
        "خروجی نمونه:\n0.8",
        "مدل را ارزیابی، مستند و مسئولانه استفاده کنید؛ حفظ حریم خصوصی و سوگیری را جدی بگیرید.",
        "python");

    add(1785,
        "Model Inference",
        "در این درس موضوع «Model Inference» را در بخش «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Model Inference: جایگاه و کاربرد این موضوع را در «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» تشخیص دهید.", "Model Inference: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: شبکه‌های عصبی، TensorFlow، PyTorch و NLP را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import torch\n\nmodel = torch.nn.Linear(3, 2)\nmodel.eval()\nwith torch.no_grad():\n    output = model(torch.tensor([[1.0, 2.0, 3.0]]))\nprint(output.shape)",
        "خروجی نمونه:\ntorch.Size([1, 2])",
        "مدل را ارزیابی، مستند و مسئولانه استفاده کنید؛ حفظ حریم خصوصی و سوگیری را جدی بگیرید.",
        "python");

    add(1786,
        "GPU Computing",
        "در این درس موضوع «GPU Computing» را در بخش «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["GPU Computing: جایگاه و کاربرد این موضوع را در «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» تشخیص دهید.", "GPU Computing: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: شبکه‌های عصبی، TensorFlow، PyTorch و NLP را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import torch\n\nprint(\"cuda available:\", torch.cuda.is_available())\ndevice = torch.device(\"cuda\" if torch.cuda.is_available() else \"cpu\")\ntensor = torch.tensor([1.0, 2.0], device=device)\nprint(tensor.device.type)",
        "خروجی نمونه:\ncuda available: False\ncpu",
        "مدل را ارزیابی، مستند و مسئولانه استفاده کنید؛ حفظ حریم خصوصی و سوگیری را جدی بگیرید.",
        "python");

    add(1787,
        "Computer Vision",
        "در این درس موضوع «Computer Vision» را در بخش «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Computer Vision: جایگاه و کاربرد این موضوع را در «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» تشخیص دهید.", "Computer Vision: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: شبکه‌های عصبی، TensorFlow، PyTorch و NLP را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from tensorflow import keras\nfrom tensorflow.keras import layers\n\nmodel = keras.Sequential([\n    keras.Input(shape=(128, 128, 3)),\n    layers.Conv2D(16, 3, activation=\"relu\"),\n    layers.MaxPooling2D(),\n    layers.Flatten(),\n    layers.Dense(3, activation=\"softmax\"),\n])\nprint(model.output_shape)",
        "خروجی نمونه:\n(None, 3)",
        "مدل را ارزیابی، مستند و مسئولانه استفاده کنید؛ حفظ حریم خصوصی و سوگیری را جدی بگیرید.",
        "python");

    add(1788,
        "Image Classification",
        "در این درس موضوع «Image Classification» را در بخش «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Image Classification: جایگاه و کاربرد این موضوع را در «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» تشخیص دهید.", "Image Classification: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: شبکه‌های عصبی، TensorFlow، PyTorch و NLP را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from tensorflow import keras\nfrom tensorflow.keras import layers\n\nmodel = keras.Sequential([\n    keras.Input(shape=(128, 128, 3)),\n    layers.Conv2D(16, 3, activation=\"relu\"),\n    layers.MaxPooling2D(),\n    layers.Flatten(),\n    layers.Dense(3, activation=\"softmax\"),\n])\nprint(model.output_shape)",
        "خروجی نمونه:\n(None, 3)",
        "مدل را ارزیابی، مستند و مسئولانه استفاده کنید؛ حفظ حریم خصوصی و سوگیری را جدی بگیرید.",
        "python");

    add(1789,
        "Object Detection",
        "در این درس موضوع «Object Detection» را در بخش «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Object Detection: جایگاه و کاربرد این موضوع را در «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» تشخیص دهید.", "Object Detection: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: شبکه‌های عصبی، TensorFlow، PyTorch و NLP را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from torchvision.models.detection import fasterrcnn_resnet50_fpn\n\nmodel = fasterrcnn_resnet50_fpn(weights=None)\nmodel.eval()\nprint(\"object detection model ready\")",
        "خروجی نمونه:\nobject detection model ready",
        "مدل را ارزیابی، مستند و مسئولانه استفاده کنید؛ حفظ حریم خصوصی و سوگیری را جدی بگیرید.",
        "python");

    add(1790,
        "Natural Language Processing",
        "در این درس موضوع «Natural Language Processing» را در بخش «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Natural Language Processing: جایگاه و کاربرد این موضوع را در «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» تشخیص دهید.", "Natural Language Processing: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: شبکه‌های عصبی، TensorFlow، PyTorch و NLP را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import re\nfrom collections import Counter\n\ntext = \"Python is great. Python is easy!\"\nwords = re.findall(r\"[a-z]+\", text.lower())\nprint(Counter(words).most_common(2))\nprint(text.split())",
        "خروجی نمونه:\n[('python', 2), ('is', 2)]\n['Python', 'is', 'great.', 'Python', 'is', 'easy!']",
        "مدل را ارزیابی، مستند و مسئولانه استفاده کنید؛ حفظ حریم خصوصی و سوگیری را جدی بگیرید.",
        "python");

    add(1791,
        "Text Processing",
        "در این درس موضوع «Text Processing» را در بخش «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Text Processing: جایگاه و کاربرد این موضوع را در «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» تشخیص دهید.", "Text Processing: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: شبکه‌های عصبی، TensorFlow، PyTorch و NLP را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import re\nfrom collections import Counter\n\ntext = \"Python is great. Python is easy!\"\nwords = re.findall(r\"[a-z]+\", text.lower())\nprint(Counter(words).most_common(2))\nprint(text.split())",
        "خروجی نمونه:\n[('python', 2), ('is', 2)]\n['Python', 'is', 'great.', 'Python', 'is', 'easy!']",
        "مدل را ارزیابی، مستند و مسئولانه استفاده کنید؛ حفظ حریم خصوصی و سوگیری را جدی بگیرید.",
        "python");

    add(1792,
        "Tokenization",
        "در این درس موضوع «Tokenization» را در بخش «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Tokenization: جایگاه و کاربرد این موضوع را در «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» تشخیص دهید.", "Tokenization: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: شبکه‌های عصبی، TensorFlow، PyTorch و NLP را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import re\nfrom collections import Counter\n\ntext = \"Python is great. Python is easy!\"\nwords = re.findall(r\"[a-z]+\", text.lower())\nprint(Counter(words).most_common(2))\nprint(text.split())",
        "خروجی نمونه:\n[('python', 2), ('is', 2)]\n['Python', 'is', 'great.', 'Python', 'is', 'easy!']",
        "مدل را ارزیابی، مستند و مسئولانه استفاده کنید؛ حفظ حریم خصوصی و سوگیری را جدی بگیرید.",
        "python");

    add(1793,
        "Word Embeddings",
        "در این درس موضوع «Word Embeddings» را در بخش «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Word Embeddings: جایگاه و کاربرد این موضوع را در «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» تشخیص دهید.", "Word Embeddings: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: شبکه‌های عصبی، TensorFlow، PyTorch و NLP را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import torch\n\nembedding = torch.nn.Embedding(100, 8)\nids = torch.tensor([1, 5, 9])\nprint(embedding(ids).shape)",
        "خروجی نمونه:\ntorch.Size([3, 8])",
        "مدل را ارزیابی، مستند و مسئولانه استفاده کنید؛ حفظ حریم خصوصی و سوگیری را جدی بگیرید.",
        "python");

    add(1794,
        "Transformers",
        "در این درس موضوع «Transformers» را در بخش «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Transformers: جایگاه و کاربرد این موضوع را در «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» تشخیص دهید.", "Transformers: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: شبکه‌های عصبی، TensorFlow، PyTorch و NLP را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from transformers import pipeline\n\ngenerator = pipeline(\"text-generation\", model=\"gpt2\")\nresult = generator(\"Python is\", max_new_tokens=5)\nprint(result[0][\"generated_text\"].startswith(\"Python is\"))",
        "خروجی نمونه:\nTrue",
        "مدل را ارزیابی، مستند و مسئولانه استفاده کنید؛ حفظ حریم خصوصی و سوگیری را جدی بگیرید.",
        "python");

    add(1795,
        "Large Language Models",
        "در این درس موضوع «Large Language Models» را در بخش «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Large Language Models: جایگاه و کاربرد این موضوع را در «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» تشخیص دهید.", "Large Language Models: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: شبکه‌های عصبی، TensorFlow، PyTorch و NLP را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "system = \"You are a helpful programming tutor.\"\nprompt = \"Explain Python functions in two short bullet points.\"\nprint(\"system:\", system)\nprint(\"user:\", prompt)\nprint(\"Use clear context, constraints and expected output format.\")",
        "خروجی نمونه:\nsystem: You are a helpful programming tutor.\nuser: Explain Python functions in two short bullet points.\nUse clear context, constraints and expected output format.",
        "مدل را ارزیابی، مستند و مسئولانه استفاده کنید؛ حفظ حریم خصوصی و سوگیری را جدی بگیرید.",
        "python");

    add(1796,
        "Prompt Engineering Concepts",
        "در این درس موضوع «Prompt Engineering Concepts» را در بخش «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Prompt Engineering Concepts: جایگاه و کاربرد این موضوع را در «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» تشخیص دهید.", "Prompt Engineering Concepts: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: شبکه‌های عصبی، TensorFlow، PyTorch و NLP را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "system = \"You are a helpful programming tutor.\"\nprompt = \"Explain Python functions in two short bullet points.\"\nprint(\"system:\", system)\nprint(\"user:\", prompt)\nprint(\"Use clear context, constraints and expected output format.\")",
        "خروجی نمونه:\nsystem: You are a helpful programming tutor.\nuser: Explain Python functions in two short bullet points.\nUse clear context, constraints and expected output format.",
        "مدل را ارزیابی، مستند و مسئولانه استفاده کنید؛ حفظ حریم خصوصی و سوگیری را جدی بگیرید.",
        "python");

    add(1797,
        "Model Fine-Tuning",
        "در این درس موضوع «Model Fine-Tuning» را در بخش «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Model Fine-Tuning: جایگاه و کاربرد این موضوع را در «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» تشخیص دهید.", "Model Fine-Tuning: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: شبکه‌های عصبی، TensorFlow، PyTorch و NLP را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from transformers import AutoModelForSequenceClassification, Trainer, TrainingArguments\n\nprint(\"Fine-tuning steps: load dataset, tokenize, configure Trainer, train, evaluate.\")",
        "خروجی نمونه:\nFine-tuning steps: load dataset, tokenize, configure Trainer, train, evaluate.",
        "مدل را ارزیابی، مستند و مسئولانه استفاده کنید؛ حفظ حریم خصوصی و سوگیری را جدی بگیرید.",
        "python");

    add(1798,
        "Model Deployment",
        "در این درس موضوع «Model Deployment» را در بخش «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Model Deployment: جایگاه و کاربرد این موضوع را در «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» تشخیص دهید.", "Model Deployment: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: شبکه‌های عصبی، TensorFlow، PyTorch و NLP را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from fastapi import FastAPI\nfrom pydantic import BaseModel\n\napp = FastAPI()\n\nclass Payload(BaseModel):\n    value: float\n\n@app.post(\"/predict\")\ndef predict(payload: Payload):\n    return {\"prediction\": payload.value * 2}\n\nprint(\"model endpoint ready\")",
        "خروجی نمونه:\nmodel endpoint ready",
        "مدل را ارزیابی، مستند و مسئولانه استفاده کنید؛ حفظ حریم خصوصی و سوگیری را جدی بگیرید.",
        "python");

    add(1799,
        "AI Application Development",
        "در این درس موضوع «AI Application Development» را در بخش «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["AI Application Development: جایگاه و کاربرد این موضوع را در «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» تشخیص دهید.", "AI Application Development: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: شبکه‌های عصبی، TensorFlow، PyTorch و NLP را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.naive_bayes import MultinomialNB\nfrom sklearn.pipeline import make_pipeline\n\ntexts = [\"good movie\", \"great film\", \"bad movie\", \"awful film\"]\nlabels = [1, 1, 0, 0]\nmodel = make_pipeline(TfidfVectorizer(), MultinomialNB())\nmodel.fit(texts, labels)\nprint(model.predict([\"great film\"])[0])",
        "خروجی نمونه:\n1",
        "مدل را ارزیابی، مستند و مسئولانه استفاده کنید؛ حفظ حریم خصوصی و سوگیری را جدی بگیرید.",
        "python");

    add(1800,
        "Responsible AI Concepts",
        "در این درس موضوع «Responsible AI Concepts» را در بخش «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Responsible AI Concepts: جایگاه و کاربرد این موضوع را در «شبکه‌های عصبی، TensorFlow، PyTorch و NLP» تشخیص دهید.", "Responsible AI Concepts: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: شبکه‌های عصبی، TensorFlow، PyTorch و NLP را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "principles = [\"privacy\", \"fairness\", \"transparency\", \"human oversight\"]\nprint(\" | \".join(principles))\nprint(\"Evaluate bias, protect data and document limitations.\")",
        "خروجی نمونه:\nprivacy | fairness | transparency | human oversight\nEvaluate bias, protect data and document limitations.",
        "مدل را ارزیابی، مستند و مسئولانه استفاده کنید؛ حفظ حریم خصوصی و سوگیری را جدی بگیرید.",
        "python");

})();
