import pyautogui
import time
import random
import math
import threading
import http.server
import socketserver

# ====== PART 1: SYSTEM SIMULATION ======
screen_width, screen_height = pyautogui.size()

def human_like_mouse_move():
    x_dest = random.randint(100, screen_width - 100)
    y_dest = random.randint(100, screen_height - 100)
    x_start, y_start = pyautogui.position()
    steps = random.randint(20, 50)
    duration = random.uniform(0.5, 2.5)

    for i in range(steps):
        t = i / steps
        x = x_start + (x_dest - x_start) * t + math.sin(t * math.pi) * 10
        y = y_start + (y_dest - y_start) * t + math.cos(t * math.pi) * 10
        pyautogui.moveTo(x, y)
        time.sleep(duration / steps)

def random_key_press():
    harmless_keys = ['shift', 'ctrl', 'alt']
    pyautogui.press(random.choice(harmless_keys))

def activity_loop():
    while True:
        human_like_mouse_move()
        if random.random() < 0.3:
            random_key_press()
        time.sleep(random.randint(20, 60))

# ====== PART 2: BROWSER SIMULATION ======
html_content = """
<!DOCTYPE html>
<html>
<head>
<title>Activity Simulator</title>
<script>
function simulateMouseMove() {
    const event = new MouseEvent('mousemove', {
        clientX: Math.random() * window.innerWidth,
        clientY: Math.random() * window.innerHeight,
        bubbles: true
    });
    document.dispatchEvent(event);
}

function simulateKeyPress() {
    const event = new KeyboardEvent('keydown', {
        key: 'a',
        bubbles: true
    });
    document.dispatchEvent(event);
}

setInterval(() => {
    simulateMouseMove();
    if (Math.random() < 0.3) {
        simulateKeyPress();
    }
}, 30000);
</script>
</head>
<body>
<h1>Browser Activity Simulation Running...</h1>
</body>
</html>
"""

class Handler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        self.send_header("Content-type", "text/html")
        self.end_headers()
        self.wfile.write(html_content.encode("utf-8"))

def start_web_server():
    with socketserver.TCPServer(("localhost", 8000), Handler) as httpd:
        print("Serving browser activity script at http://localhost:8000")
        httpd.serve_forever()

# ====== RUN BOTH IN PARALLEL ======
threading.Thread(target=activity_loop, daemon=True).start()
start_web_server()
