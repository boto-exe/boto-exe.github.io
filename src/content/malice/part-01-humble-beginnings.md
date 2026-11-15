---
title: "Humble Beginnings, The Win32 API"
date: 2026-11-15
part: 1
summary: "The first part of the Malice series, exploring the Win32 API and how to create a simple message box program."
tags: ["Part 1", "Win32 API", "Message Box"]
draft: false
---

## Introduction

Have you ever wondered how a program can interact with the windows operating system and kernel? Well, even if you didn't I will tell you anyway. The answer in the windows32 API. To put simply, an API, or Application Programming Interface, is a set of functions and protocols that allow different software applications to communicate with each other. In the case of the Win32 API, it provides a way for programs to interact with the Windows operating system and access its features and services. That is exactly why understanding the Win32 API is crucial for malware development, as it allows us to create programs that can interact with the operating system in a variety of ways, which in turn allows us to create more sophisticated and effective malware.

First, before we dive into the win32 API, I would love to point to a few resources that are incredibly helpful in understanding the win32 API, how to use it and the lesser documented NTDLL/Native API, as well as some other tools that will facilitate our journey in malware development.

- The first resource is the [MSDN (Microsoft Developer Network)](https://visualstudio.microsoft.com/msdn-platforms/) documentation, which provides detailed information on the Win32 API functions, structures, and constants. It is a great starting point for understanding the basics of the API and how to use it in your programs. Using it is rather simple, just search for the function you are interested in and add 'msdn' to the end of your search query. For example, if you are interested in the 'CreateFile' function, you can search for 'CreateFile msdn' and it will take you to the relevant documentation page.

- The second is one that we will not use right now but will be very useful later on in the series and our journey. And that is the ntdll documentation as there is no official documentation for it, however it was reversed engineered by some incredibly talented individuals and researchers, most notably [m417z](https://ntdoc.m417z.com/).

- Third, we want to test our techniques in a safe way without detonating a real payload on our host so we will use these shellcodes for the calculator app from [Peter Ferrie's repository](https://github.com/peterferrie/win-exec-calc-shellcode). This will allow us to test our injection techniques without causing any harm to our host system, though I recommend using a VM for testing as well.

- Finally, a good tool to use is [Shellcrypt](https://github.com/Whispergate/Shellcrypt) (specifically the fork by [Whispergate](https://github.com/Whispergate) cuz of additional functionality like steganography, very very amazing people go check them out) which allows us to encrypt our shellcode and obfuscate it, making it harder for AV and EDRs to detect it. This will be useful later on in the series when we start to explore more advanced techniques for evading detection. Though it is also helpful to format our shellcode into an array of bytes that we can use in our programs.

Now that we are done with the intro, let's get started, shall we?

---

## Getting Started with the Win32 API

The Win32 API is exposed to us through a set of header files and libraries that ship with the Windows SDK (or MinGW if you are on Linux/cross compiling). The most important header for almost everything we will do is `windows.h`, which pulls in the core definitions, types, and function prototypes we need.

For our first program, we are going to keep it dead simple and just pop a message box on screen. This is basically the "hello world" of Win32 programming, and it introduces you to a few core concepts: function calls into the API, handles, and string types.

Here is the full program:

```c
#include <windows.h>

int main() {
    MessageBoxA(NULL, "Hello from the Win32 API", "Malice Series - Part 1", MB_OK | MB_ICONINFORMATION);
    return 0;
}
```

Let's break down `MessageBoxA`:

- The first parameter is a window handle (`HWND`), we will discuss what a handle is in more detail in the next part of this series. Passing `NULL` just means the message box has no parent window.
- The second parameter is the body text of the box.
- The third is the title bar text.
- The fourth is a set of flags controlling the buttons and icon shown. `MB_OK` gives us a single OK button, and `MB_ICONINFORMATION` gives us the little info icon.

The "A" suffix on `MessageBoxA` matters. A lot of Win32 functions that deal with strings come in two flavors: an `A` version for ANSI strings and a `W` version for wide (UTF-16) strings, like `MessageBoxW`. Under the hood these often resolve to the same underlying implementation, just with different string handling. Keep this naming convention in mind, it shows up constantly once you start digging into process injection and other techniques later in this series.

We can even use the `MessageBoxW` version and still properly encode our strings by appending an `L` prefix to our string literals, like so:

```c
#include <windows.h>

int main() {
    MessageBoxW(NULL, L"Hello from the Win32 API", L"Malice Series - Part 1", MB_OK | MB_ICONINFORMATION);
    return 0;
}
```

### Compiling it

If you are using MinGW, compiling this is as simple as:

```bash
x86_64-w64-mingw32-gcc messagebox.c -o messagebox.exe
```

If you are on Windows with the MSVC toolchain, you can use `cl.exe` from a Developer Command Prompt:

```
cl.exe messagebox.c /link /SUBSYSTEM:WINDOWS
```

Note the `/SUBSYSTEM:WINDOWS` flag, without it the linker assumes a console app and expects `main()` instead of `WinMain()`.

Run the resulting executable and you should see a little message box pop up. Congratulations, you just made your first Win32 API call.

![](image.png)

In the next part of this series, we will build on this by looking at how to allocate memory and write shellcode into a process, which is where things start getting more interesting.