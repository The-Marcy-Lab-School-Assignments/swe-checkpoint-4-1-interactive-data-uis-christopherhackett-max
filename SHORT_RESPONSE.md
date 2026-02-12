# Short Response Questions

Answer each of these questions completely but concisely. Use the proper technical terminology. You may refer to the [Marcy Lab School Docs](https://marcylabschool.gitbook.io/marcy-lab-school-docs) or Google but do NOT copy and paste definitions or explanations verbatim. 

You can earn up to 6 points for each response (3 points for writing quality, 3 points for technical content). 

Before submitting your responses, use a spell checker / AI to ensure that you have no grammar or spelling mistakes.

## Question 1: Asynchronous Code

Functions like `fetch()` are "asynchronous". Explain what that means and why it is so important to be able to execute code asynchronously?

**Your Answer:**

**Asynchronous** code executes without stopping the rest of the program from continuing. This is valuable because it lets long-running operations happen in the background while other code kees running. This means a webpage can load several things at the same time, so a slow or long-running function won't freeze the rest of the page.

## Question 2: GET vs. POST

What is the difference between a `GET` request and a `POST` request? Provide examples in real world applications where each might be used under the hood?

**Your Answer:**

A `GET` request is used when we want to retrieve or read data *from* an **API or UR**, whereas a `POST` request is used when we want to *send* data to an **API or URL**. For instance, fetching from a random image generation API is a `GET` request, since fetch defaults to `GET`, it simply reads the response and saves it. On the other hand, a form submission is av`POST` request, where a user's input is sent to a server to be saved.

## Question 3: What is Vite and Why Use It?

What is Vite? What problem does it solve? And are there alternatives?

**Your Answer:**

**Vite** is a modern frontend build tool that serves files as **native ES Modules** during development, only changing a file when the browser requests it. Giving you quick server startup and fast reloads.

Some alternatives are **Webpack, Parcel, and Turbopack**