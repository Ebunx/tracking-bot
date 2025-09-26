import pyautogui
import time
import random

# Keep fail-safe ON for safety
pyautogui.FAILSAFE = True  

# Screen size
screen_width, screen_height = pyautogui.size()
SAFE_MARGIN = 20  # pixels from each edge to avoid corners

# Words for typing simulation
words = ["project", "task", "update", "meeting", "review", "plan", "note", "check", "status", "code"]

def small_jitter_moves():
    """Small irregular mouse movements within safe bounds"""
    for _ in range(random.randint(5, 15)):
        x, y = pyautogui.position()
        dx = random.randint(-5, 5)
        dy = random.randint(-5, 5)
        new_x = max(SAFE_MARGIN, min(screen_width - SAFE_MARGIN, x + dx))
        new_y = max(SAFE_MARGIN, min(screen_height - SAFE_MARGIN, y + dy))
        pyautogui.moveTo(new_x, new_y, duration=random.uniform(0.05, 0.2))

def random_mouse_move():
    """Move mouse to a random safe spot"""
    x_dest = random.randint(SAFE_MARGIN, screen_width - SAFE_MARGIN)
    y_dest = random.randint(SAFE_MARGIN, screen_height - SAFE_MARGIN)
    pyautogui.moveTo(x_dest, y_dest, duration=random.uniform(0.5, 1.5))
    small_jitter_moves()

def random_click():
    """Random safe mouse click"""
    random_mouse_move()
    pyautogui.click()

def type_random_word():
    """Type a random word like a human"""
    word = random.choice(words)
    for char in word:
        pyautogui.typewrite(char)
        time.sleep(random.uniform(0.05, 0.2))
    pyautogui.press('enter')

def random_scroll():
    """Scroll up or down"""
    pyautogui.scroll(random.choice([100, -100]))

def switch_window():
    """Simulate Alt+Tab to change active window"""
    pyautogui.keyDown('alt')
    pyautogui.press('tab')
    pyautogui.keyUp('alt')

# MAIN LOOP
try:
    while True:
        action = random.choice([
            random_mouse_move,
            random_click,
            type_random_word,
            random_scroll,
            switch_window,
            small_jitter_moves
        ])
        
        action()  # Perform the random action
        
        # Random pause between actions
        time.sleep(random.uniform(3, 15))

except KeyboardInterrupt:
    print("\n[STOPPED] Script interrupted by user.")
