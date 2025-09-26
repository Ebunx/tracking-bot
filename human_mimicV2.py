import pyautogui
import time
import random
import webbrowser
import os
import math

screen_width, screen_height = pyautogui.size()

# Word list for typing simulation
words = ["project", "task", "update", "meeting", "review", "plan", "note", "check", "status", "code"]

# Local file paths to open (customize these)
files_to_open = [
    r"C:\Windows\System32\notepad.exe",  # Notepad
    r"C:\Windows\System32\calc.exe",     # Calculator
]

# Websites to open
websites = [
    "https://google.com",
    "https://news.ycombinator.com",
    "https://github.com",
    "https://wikipedia.org"
]

def small_jitter_moves():
    """Small irregular mouse movements"""
    for _ in range(random.randint(5, 15)):
        x, y = pyautogui.position()
        dx = random.randint(-5, 5)
        dy = random.randint(-5, 5)
        pyautogui.moveTo(x + dx, y + dy, duration=random.uniform(0.05, 0.2))

def random_mouse_move():
    """Move mouse to a random spot on screen"""
    x_dest = random.randint(50, screen_width - 50)
    y_dest = random.randint(50, screen_height - 50)
    pyautogui.moveTo(x_dest, y_dest, duration=random.uniform(0.5, 1.5))
    small_jitter_moves()

def random_click():
    """Random mouse click"""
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

def open_random_file():
    """Open a random local file"""
    file_path = random.choice(files_to_open)
    os.startfile(file_path)

def open_random_website():
    """Open a random website"""
    webbrowser.open(random.choice(websites), new=2)

# MAIN LOOP
while True:
    action = random.choice([
        random_mouse_move,
        random_click,
        type_random_word,
        random_scroll,
        switch_window,
        small_jitter_moves,
        open_random_file,
        open_random_website
    ])
    
    action()
    
    # Random pause between actions
    time.sleep(random.uniform(5, 20))
