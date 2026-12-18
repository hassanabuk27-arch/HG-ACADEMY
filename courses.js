
/* HG ACADEMY - COURSES
   Faculties: 7
   Total Courses: 37
*/

window.HG_COURSES = {
  "Computer Engineering": [
    {
      id: "computer-fundamentals",
      title: "Computer Fundamentals",
      faculty: "Computer Engineering",
      level: "Beginner",
      duration: "8 Lessons",
      description: "A complete introduction to computers, their history, types, hardware, software, memory, processing and responsible use.",
      objectives: [
        "Explain what a computer is and how it works.",
        "Understand the history and development of computers.",
        "Identify different types of computers.",
        "Understand computer hardware and software.",
        "Explain input, processing, output and storage.",
        "Understand computer memory and storage devices.",
        "Recognise basic computer security principles."
      ],
      lessons: [
        {
          id: "lesson-1",
          title: "Introduction to Computers",
          explanation: `
A computer is an electronic device that receives data, processes it according to instructions, stores information and produces useful results.

A computer does not think like a human being. It follows instructions created by people through programs.

MAIN FUNCTIONS OF A COMPUTER

1. Input: Receiving data through devices such as keyboards, microphones and scanners.
2. Processing: Working on the received data according to instructions.
3. Output: Presenting the result through a monitor, printer or speaker.
4. Storage: Keeping data and information for future use.

DATA AND INFORMATION

Data refers to raw facts that have not yet been organised into meaningful form.

Information is data that has been processed and arranged to make it useful.

Example:
The numbers 20, 30 and 40 are data. Their average, 30, is information produced through processing.

CHARACTERISTICS OF COMPUTERS

- Speed: Computers can perform many operations quickly.
- Accuracy: They can produce accurate results when given correct instructions and data.
- Storage: They can store large amounts of information.
- Automation: They can perform programmed tasks automatically.
- Consistency: They can repeat tasks without becoming tired.

LIMITATIONS

Computers depend on instructions, electricity or power sources, functioning components and reliable information. Incorrect input or instructions can produce incorrect results.
          `,
          keyTerms: [
            {term: "Computer", definition: "An electronic device that processes data according to instructions."},
            {term: "Data", definition: "Raw facts that have not yet been processed."},
            {term: "Information", definition: "Processed data that has meaning."},
            {term: "Input", definition: "Data entered into a computer."},
            {term: "Processing", definition: "The operations performed on data."}
          ],
          example: "When a student enters examination scores into a computer, the scores are input data. The computer calculates the total and average, then displays the results as information.",
          activity: "Write five examples of computers used in everyday life. Explain one task each computer performs.",
          questions: [
            {question: "What is a computer?", answer: "An electronic device that receives and processes data according to instructions."},
            {question: "What is the difference between data and information?", answer: "Data is raw facts, while information is processed data with meaning."},
            {question: "Mention the four basic functions of a computer.", answer: "Input, processing, output and storage."}
          ]
        },
        {
          id: "lesson-2",
          title: "History and Generations of Computers",
          explanation: `
The development of computers happened over many years. Early calculating tools helped people perform mathematical tasks before electronic computers were developed.

IMPORTANT DEVELOPMENTS

1. Abacus: An early counting tool used for arithmetic.
2. Mechanical calculators: Machines designed to assist with calculations.
3. Early programmable ideas: Inventors developed concepts for machines that could follow instructions.
4. Electronic computers: These introduced electronic components for processing information.
5. Modern computers: Today's computers are smaller, faster and more powerful than many early machines.

GENERATIONS OF COMPUTERS

First Generation:
Used vacuum tubes. These machines were large, consumed much electricity and produced considerable heat.

Second Generation:
Used transistors, which were smaller and more reliable than vacuum tubes.

Third Generation:
Used integrated circuits, allowing many electronic components to be placed together.

Fourth Generation:
Used microprocessors, making personal computers more practical and widely available.

Fifth Generation:
Often associated with advanced computing developments such as artificial intelligence, natural language processing and parallel computing.

WHY COMPUTER HISTORY MATTERS

Studying computer history helps learners understand how technology changes and how earlier inventions contributed to modern digital systems.
          `,
          keyTerms: [
            {term: "Vacuum Tube", definition: "An electronic component used in early computers."},
            {term: "Transistor", definition: "A semiconductor device used to control electronic signals."},
            {term: "Integrated Circuit", definition: "A set of electronic components built onto a small chip."},
            {term: "Microprocessor", definition: "A processor implemented on an integrated circuit."}
          ],
          example: "A modern smartphone uses highly integrated electronic components and is far smaller than many early electronic computers.",
          activity: "Create a table showing the five computer generations, their major technology and one important feature of each.",
          questions: [
            {question: "Which technology was used in first-generation computers?", answer: "Vacuum tubes."},
            {question: "What replaced vacuum tubes in second-generation computers?", answer: "Transistors."},
            {question: "What made personal computers more practical in the fourth generation?", answer: "The development of microprocessors."}
          ]
        },
        {
          id: "lesson-3",
          title: "Types of Computers",
          explanation: `
Computers can be classified according to size, processing power, purpose and the type of work they perform.

1. SUPERCOMPUTERS

These are extremely powerful computers designed to perform complex calculations. They are used in scientific research, weather modelling and other demanding tasks.

2. MAINFRAME COMPUTERS

Mainframes are designed to process large volumes of data and support many users. Large organisations may use them for important business operations.

3. SERVERS

Servers provide services or information to other computers over a network. A web server, for example, can deliver website pages to visitors.

4. PERSONAL COMPUTERS

These are computers designed for individual use. Desktop computers and laptops are common examples.

5. MOBILE COMPUTERS

Smartphones and tablets are portable computers that support communication, learning, entertainment and productivity.

6. EMBEDDED COMPUTERS

These are built into other devices to control particular functions, such as systems in vehicles or household equipment.

Computers can also be classified as general-purpose or special-purpose systems.
          `,
          keyTerms: [
            {term: "Supercomputer", definition: "A very powerful computer for demanding calculations."},
            {term: "Mainframe", definition: "A large system designed to handle substantial workloads and many users."},
            {term: "Server", definition: "A computer or service that provides resources to other systems."},
            {term: "Embedded Computer", definition: "A computer built into another device."}
          ],
          example: "A laptop is a personal computer, while a computer built into a vehicle to manage a particular function is an embedded computer.",
          activity: "List six types of computers and explain where each type may be used.",
          questions: [
            {question: "Which computers are used for highly demanding scientific calculations?", answer: "Supercomputers."},
            {question: "What is a server?", answer: "A computer or service that provides resources to other computers."},
            {question: "Give one example of an embedded computer.", answer: "A computer system built into a vehicle or household appliance."}
          ]
        },
        {
          id: "lesson-4",
          title: "Computer Hardware",
          explanation: `
Hardware refers to the physical parts of a computer that can be seen and touched.

MAIN HARDWARE COMPONENTS

1. Central Processing Unit (CPU):
The CPU executes instructions and performs calculations. It is often described as the brain of the computer.

2. Motherboard:
The main circuit board that connects important computer components.

3. Random Access Memory (RAM):
Temporary working memory used by programs while they are running. Its contents are generally lost when power is removed.

4. Storage Drive:
A device used to keep files and programs for longer periods. Examples include hard disk drives and solid-state drives.

5. Input Devices:
Devices used to enter data, such as keyboards, mice and scanners.

6. Output Devices:
Devices that present results, such as monitors, printers and speakers.

7. Power Supply:
Provides electrical power to the components of a computer.

Hardware components work together. A computer needs compatible components and appropriate software to perform useful tasks.
          `,
          keyTerms: [
            {term: "Hardware", definition: "The physical components of a computer."},
            {term: "CPU", definition: "The central processing unit that executes instructions."},
            {term: "Motherboard", definition: "The main circuit board connecting computer components."},
            {term: "RAM", definition: "Temporary working memory used by active programs."},
            {term: "Storage Drive", definition: "A device used to store files and programs."}
          ],
          example: "When typing a document, the keyboard sends input, the CPU processes instructions, RAM supports active work and the monitor displays the document.",
          activity: "Draw a computer and label at least six hardware components. State the function of each.",
          questions: [
            {question: "What is computer hardware?", answer: "The physical parts of a computer."},
            {question: "What is the function of the CPU?", answer: "It executes instructions and performs calculations."},
            {question: "What is the difference between RAM and storage?", answer: "RAM provides temporary working memory, while storage keeps files for longer periods."}
          ]
        },
        {
          id: "lesson-5",
          title: "Computer Software",
          explanation: `
Software refers to the programs and instructions that tell computer hardware what to do.

TYPES OF SOFTWARE

1. SYSTEM SOFTWARE

System software manages computer hardware and provides a platform for applications.

Examples include operating systems and device drivers.

2. APPLICATION SOFTWARE

Application software helps users perform particular tasks.

Examples:
- Word processors.
- Spreadsheet programs.
- Web browsers.
- Presentation software.
- Educational applications.

3. UTILITY SOFTWARE

Utility programs help maintain, protect or manage computer systems. Examples include backup and security tools.

OPERATING SYSTEM

An operating system manages resources such as memory, files, devices and running programs.

Examples include Windows, Linux, macOS, Android and iOS.

SOFTWARE INSTALLATION AND UPDATES

Software should be obtained from trusted sources. Updates can correct errors, improve features and address security weaknesses.

Users should respect software licences and avoid installing suspicious programs.
          `,
          keyTerms: [
            {term: "Software", definition: "Programs and instructions used by a computer."},
            {term: "Operating System", definition: "System software that manages computer resources."},
            {term: "Application", definition: "Software designed to help users perform tasks."},
            {term: "Driver", definition: "Software that helps an operating system communicate with hardware."}
          ],
          example: "Android is an operating system. A browser installed on an Android phone is application software.",
          activity: "Write down five software applications you know and explain the task each one performs.",
          questions: [
            {question: "What is software?", answer: "Programs and instructions that tell a computer what to do."},
            {question: "Give two examples of operating systems.", answer: "Android and Windows."},
            {question: "What is application software?", answer: "Software designed to help users perform particular tasks."}
          ]
        },
        {
          id: "lesson-6",
          title: "Input, Processing, Output and Storage",
          explanation: `
The Input-Processing-Output-Storage model explains how a computer handles information.

INPUT

Input is the data entered into a computer. Examples include text typed on a keyboard, images captured by a camera and sound recorded by a microphone.

PROCESSING

Processing involves operations performed on input data. The CPU executes instructions to calculate, compare, organise or transform information.

OUTPUT

Output is the result produced by a computer. It may appear on a screen, come through speakers or be printed on paper.

STORAGE

Storage keeps data and information so they can be used later.

EXAMPLE

When a student calculates examination results:
1. Scores are entered as input.
2. The computer calculates the total.
3. The result is displayed as output.
4. The result may be saved for future reference.

This model is useful for understanding many computer systems.
          `,
          keyTerms: [
            {term: "Input", definition: "Data entered into a computer."},
            {term: "Processing", definition: "Operations performed on data."},
            {term: "Output", definition: "Information produced by a computer."},
            {term: "Storage", definition: "Keeping information for future use."}
          ],
          example: "A calculator receives numbers, performs a calculation and displays the answer.",
          activity: "Describe the input, processing, output and storage stages involved when preparing a school report on a computer.",
          questions: [
            {question: "What is input?", answer: "Data entered into a computer."},
            {question: "Which component commonly performs processing instructions?", answer: "The CPU."},
            {question: "What is output?", answer: "The result produced by a computer."}
          ]
        },
        {
          id: "lesson-7",
          title: "Computer Memory and Storage",
          explanation: `
Memory and storage allow computers to hold data and instructions.

PRIMARY MEMORY

RAM is working memory used by active programs. It is generally temporary.

ROM is non-volatile memory that stores information needed for particular system functions.

SECONDARY STORAGE

Secondary storage keeps information for longer periods.

Examples include:
- Hard Disk Drives (HDD).
- Solid-State Drives (SSD).
- USB flash drives.
- Memory cards.
- Optical discs.

UNITS OF STORAGE

A bit is a binary digit, either 0 or 1.
A byte commonly contains 8 bits.
Larger units include kilobytes, megabytes, gigabytes and terabytes.

RAM AND STORAGE ARE DIFFERENT

More RAM can help a computer handle more active tasks. More storage provides space for files, applications and other information.

BACKUP

A backup is an additional copy of important information. Backups help people recover data if the original copy becomes unavailable.
          `,
          keyTerms: [
            {term: "RAM", definition: "Temporary working memory."},
            {term: "ROM", definition: "Non-volatile memory used for particular system information."},
            {term: "HDD", definition: "A storage device that uses magnetic disks."},
            {term: "SSD", definition: "A storage device that uses flash memory."},
            {term: "Backup", definition: "An additional copy of information kept for recovery."}
          ],
          example: "A phone may have 4 GB of RAM and 64 GB of storage. These figures describe different resources and are not interchangeable.",
          activity: "Compare RAM, ROM, HDD and SSD in a table. Include their main purposes.",
          questions: [
            {question: "What is RAM?", answer: "Temporary working memory used by active programs."},
            {question: "What is secondary storage?", answer: "Storage used to keep information for longer periods."},
            {question: "Why are backups important?", answer: "They help recover information if the original data is lost or damaged."}
          ]
        },
        {
          id: "lesson-8",
          title: "Computer Security and Responsible Use",
          explanation: `
Computer security means protecting computer systems, accounts, networks and information from unauthorised access, damage or misuse.

COMMON SECURITY RISKS

- Malware: Harmful software that may damage systems or misuse information.
- Phishing: Deceptive messages designed to trick people into revealing information.
- Weak passwords: Passwords that are easy to guess.
- Unauthorised access: Access to systems or information without permission.
- Data loss: Information becoming unavailable or damaged.

BASIC PROTECTION

1. Use strong, unique passwords.
2. Enable multi-factor authentication where available.
3. Keep operating systems and applications updated.
4. Avoid suspicious links and unexpected attachments.
5. Back up important files.
6. Lock devices when not in use.
7. Use trusted networks and websites.

RESPONSIBLE COMPUTER USE

Respect other people's privacy, intellectual property and accounts. Do not access systems without permission or share private information carelessly.

DIGITAL CITIZENSHIP

Digital citizenship means using technology responsibly, respectfully and safely.
          `,
          keyTerms: [
            {term: "Cybersecurity", definition: "The protection of digital systems and information."},
            {term: "Malware", definition: "Software designed to cause harm or misuse a system."},
            {term: "Phishing", definition: "A deceptive attempt to obtain private information."},
            {term: "Backup", definition: "An additional copy of important data."},
            {term: "Digital Citizenship", definition: "Responsible and respectful use of digital technology."}
          ],
          example: "A student receives an unexpected message asking for an account password. The responsible action is not to share the password and to verify the message through an official channel.",
          activity: "Prepare a list of ten rules for safe and responsible computer use.",
          questions: [
            {question: "What is cybersecurity?", answer: "The protection of digital systems and information."},
            {question: "What is phishing?", answer: "A deceptive attempt to obtain private information."},
            {question: "Mention three ways to protect a computer account.", answer: "Use unique passwords, enable multi-factor authentication and avoid suspicious links."}
          ]
        }
      ],
      finalAssessment: [
        {question: "Define a computer.", answer: "An electronic device that receives and processes data according to instructions."},
        {question: "Name the four basic computer functions.", answer: "Input, processing, output and storage."},
        {question: "What technology was used in first-generation computers?", answer: "Vacuum tubes."},
        {question: "What is hardware?", answer: "The physical components of a computer."},
        {question: "What is software?", answer: "Programs and instructions used by a computer."},
        {question: "What is the role of an operating system?", answer: "It manages computer resources and provides services for applications."},
        {question: "Explain the difference between RAM and secondary storage.", answer: "RAM is temporary working memory; secondary storage keeps files for longer periods."},
        {question: "What is a backup?", answer: "An additional copy of information kept for recovery."},
        {question: "What is phishing?", answer: "A deceptive attempt to obtain private information."},
        {question: "Mention two responsible computer-use practices.", answer: "Respect privacy and use technology only with proper permission."}
      ],
      summary: "Students have studied the meaning and functions of computers, computer history, types of computers, hardware, software, data processing, memory, storage and basic cybersecurity. They should now be able to explain how computer systems work and how to use them responsibly."
    }
  ],

    {
      id: "html-and-css",
      title: "HTML and CSS",
      faculty: "Computer Engineering",
      level: "Beginner",
      duration: "10 Lessons",
      description: "Learn how to create structured, attractive and responsive web pages using HTML and CSS.",
      objectives: [
        "Understand HTML and its purpose.",
        "Create properly structured HTML documents.",
        "Use headings, paragraphs, links and images.",
        "Create lists, tables and forms.",
        "Understand CSS styling.",
        "Use selectors, colours, fonts and spacing.",
        "Understand the CSS box model.",
        "Create responsive web pages."
      ],
      lessons: [
        {
          id: "lesson-1",
          title: "Introduction to HTML",
          explanation: `
HTML means HyperText Markup Language. It is the standard markup language used to structure content on web pages.

HTML tells a browser what different parts of a page represent.

Examples:
- Headings introduce topics.
- Paragraphs contain text.
- Links connect pages.
- Images display pictures.
- Forms collect information.

HTML uses elements written with tags.

Example:

<h1>Welcome to HG Academy</h1>
<p>Learn Today. Build Tomorrow.</p>

In this example:
- <h1> creates a main heading.
- <p> creates a paragraph.

HTML is not a programming language. It is a markup language used to organise web content.
          `,
          keyTerms: [
            {term: "HTML", definition: "HyperText Markup Language."},
            {term: "Tag", definition: "A markup instruction written inside angle brackets."},
            {term: "Element", definition: "An HTML structure, often consisting of an opening tag, content and closing tag."},
            {term: "Attribute", definition: "Additional information written inside an HTML opening tag."}
          ],
          example: "<h1>My First Website</h1>\n<p>This is my first web page.</p>",
          activity: "Write a simple HTML page containing one heading and two paragraphs.",
          questions: [
            {question: "What does HTML stand for?", answer: "HyperText Markup Language."},
            {question: "What is the purpose of HTML?", answer: "To structure content on web pages."},
            {question: "Which tag creates a paragraph?", answer: "<p>."}
          ]
        },
        {
          id: "lesson-2",
          title: "HTML Document Structure",
          explanation: `
Every standard HTML document has a basic structure.

Example:

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Website</title>
</head>
<body>
  <h1>Welcome</h1>
  <p>This is my website.</p>
</body>
</html>

DOCUMENT PARTS

1. <!DOCTYPE html> tells the browser to use modern HTML.
2. <html> is the root element.
3. <head> contains information about the document.
4. <meta> provides information such as character encoding and viewport settings.
5. <title> sets the browser tab title.
6. <body> contains the visible page content.

The viewport setting helps pages display properly on mobile devices.

Good HTML documents should be organised, readable and properly nested.
          `,
          keyTerms: [
            {term: "DOCTYPE", definition: "A declaration identifying the HTML document type."},
            {term: "Head", definition: "The section containing document metadata."},
            {term: "Body", definition: "The section containing visible page content."},
            {term: "Viewport", definition: "The visible area of a web page."}
          ],
          example: "Create an HTML file called index.html and add the standard document structure shown in this lesson.",
          activity: "Create a complete HTML document with a title, heading and paragraph.",
          questions: [
            {question: "What is the purpose of the head element?", answer: "It contains document metadata and related information."},
            {question: "Where is visible page content normally placed?", answer: "Inside the body element."},
            {question: "Why is the viewport meta tag useful?", answer: "It helps the page adapt to the device's screen."}
          ]
        },
        {
          id: "lesson-3",
          title: "Headings, Paragraphs and Text",
          explanation: `
HTML provides different elements for organising text.

HEADINGS

HTML has six heading levels:
<h1> is the highest-level heading.
<h6> is the lowest-level heading.

Example:

<h1>Computer Science</h1>
<h2>Introduction</h2>
<h3>Meaning of Computers</h3>

Use headings in a logical order to organise information.

PARAGRAPHS

The <p> element is used for paragraphs.

TEXT EMPHASIS

<strong> indicates strong importance.
<em> indicates emphasis.

Example:

<p><strong>Important:</strong> Save your work regularly.</p>
<p><em>Learning requires practice.</em></p>

LINE BREAKS

The <br> element creates a line break. It should be used only when a line break is meaningful, not as a replacement for proper page layout.

Good text structure makes a website easier to read and understand.
          `,
          keyTerms: [
            {term: "Heading", definition: "An element used to introduce a section of content."},
            {term: "Paragraph", definition: "A block of related text."},
            {term: "Strong", definition: "An element indicating strong importance."},
            {term: "Emphasis", definition: "An element indicating emphasis in text."}
          ],
          example: "<h1>About HG Academy</h1>\n<h2>Our Mission</h2>\n<p>We support learning and skill development.</p>",
          activity: "Create a page with one main heading, three smaller headings and four paragraphs.",
          questions: [
            {question: "How many HTML heading levels are available?", answer: "Six, from h1 to h6."},
            {question: "Which element creates a paragraph?", answer: "<p>."},
            {question: "Which element indicates strong importance?", answer: "<strong>."}
          ]
        },
        {
          id: "lesson-4",
          title: "Links and Images",
          explanation: `
Links allow users to move from one page or resource to another.

THE ANCHOR ELEMENT

Example:

<a href="https://example.com">Visit Website</a>

The href attribute contains the destination.

An image can be added using the <img> element.

Example:

<img src="academy.jpg" alt="Students learning">

Important image attributes:

src: Specifies the image location.
alt: Provides a text description.
width: Can specify the displayed width.
height: Can specify the displayed height.

The img element is a void element and does not need a closing tag.

LINK TYPES

External links lead to another website.
Internal links lead to another page within the same website.
Email links can open a user's email application.

Example:

<a href="about.html">About Us</a>

Use meaningful link text so visitors understand where a link leads.
          `,
          keyTerms: [
            {term: "Anchor", definition: "The HTML element used to create links."},
            {term: "href", definition: "The attribute that specifies a link destination."},
            {term: "src", definition: "The attribute specifying an image or other resource location."},
            {term: "alt", definition: "Text describing an image."}
          ],
          example: "<a href=\"courses.html\">View Courses</a>\n<img src=\"classroom.jpg\" alt=\"Students in a classroom\">",
          activity: "Create a web page containing two links and two images with meaningful alternative text.",
          questions: [
            {question: "Which HTML element creates a link?", answer: "<a>."},
            {question: "What is the purpose of href?", answer: "It specifies the destination of a link."},
            {question: "Why is alt text useful?", answer: "It describes an image and supports accessibility."}
          ]
        },
        {
          id: "lesson-5",
          title: "HTML Lists and Tables",
          explanation: `
HTML lists help organise related information.

UNORDERED LIST

An unordered list uses bullet points.

<ul>
  <li>HTML</li>
  <li>CSS</li>
  <li>JavaScript</li>
</ul>

ORDERED LIST

An ordered list uses a sequence.

<ol>
  <li>Open your editor</li>
  <li>Create a file</li>
  <li>Write HTML</li>
</ol>

TABLES

Tables organise information into rows and columns.

Important table elements:

<table>: Creates a table.
<tr>: Creates a row.
<th>: Creates a heading cell.
<td>: Creates a data cell.
<caption>: Provides a table title.

Example:

<table>
  <caption>Student Results</caption>
  <tr>
    <th>Name</th>
    <th>Score</th>
  </tr>
  <tr>
    <td>Amina</td>
    <td>85</td>
  </tr>
</table>

Tables should be used for tabular information, not for arranging the entire page layout.
          `,
          keyTerms: [
            {term: "Unordered List", definition: "A list that normally displays bullet points."},
            {term: "Ordered List", definition: "A list that displays items in a sequence."},
            {term: "Table", definition: "A structure for displaying information in rows and columns."},
            {term: "Table Header", definition: "A cell identifying a table column or row."}
          ],
          example: "Create a table showing three courses and their lesson counts.",
          activity: "Build a page containing one ordered list, one unordered list and one table.",
          questions: [
            {question: "Which element creates an unordered list?", answer: "<ul>."},
            {question: "Which element creates an ordered list?", answer: "<ol>."},
            {question: "Which element creates a table row?", answer: "<tr>."}
          ]
        },
        {
          id: "lesson-6",
          title: "HTML Forms",
          explanation: `
Forms allow websites to collect information from users.

Forms are commonly used for:
- Registration.
- Login.
- Contact messages.
- Search.
- Feedback.

IMPORTANT FORM ELEMENTS

<form>: Contains form controls.
<label>: Describes an input field.
<input>: Collects different types of information.
<textarea>: Collects longer text.
<select>: Provides a list of choices.
<option>: Defines a choice inside a select element.
<button>: Creates a button.

Example:

<form>
  <label for="studentName">Full Name</label>
  <input id="studentName" name="studentName" type="text" required>

  <label for="email">Email</label>
  <input id="email" name="email" type="email" required>

  <button type="submit">Register</button>
</form>

INPUT TYPES

text: General text.
email: Email address.
password: Password entry.
number: Numeric input.
date: Date selection.
checkbox: Multiple independent selections.
radio: One choice from a group.

The required attribute indicates that a field must be completed.

IMPORTANT

HTML forms only provide the interface for collecting information. A working registration system also needs suitable JavaScript and/or a secure backend service. Never collect or store sensitive passwords in an unprotected way.
          `,
          keyTerms: [
            {term: "Form", definition: "An HTML structure used to collect user information."},
            {term: "Input", definition: "A control used to collect a value."},
            {term: "Label", definition: "Text describing a form control."},
            {term: "Required", definition: "An attribute indicating that a field must be completed."}
          ],
          example: "Build a student registration form with name, email, course selection and a submit button.",
          activity: "Create a sample registration form using at least four input fields.",
          questions: [
            {question: "What is an HTML form used for?", answer: "It is used to collect information from users."},
            {question: "Which element provides a description for an input?", answer: "<label>."},
            {question: "What does required do?", answer: "It indicates that a field must be completed before normal form submission."}
          ]
        },
        {
          id: "lesson-7",
          title: "Introduction to CSS",
          explanation: `
CSS means Cascading Style Sheets. It controls the appearance and layout of HTML documents.

HTML provides structure while CSS provides presentation.

CSS can control:
- Colours.
- Fonts.
- Backgrounds.
- Spacing.
- Borders.
- Layout.
- Responsive behaviour.

THREE WAYS TO ADD CSS

1. Inline CSS: Written inside an HTML element using the style attribute.
2. Internal CSS: Written inside a style element in the document head.
3. External CSS: Written in a separate .css file.

External CSS is commonly preferred for larger projects because it separates content from presentation.

Example:

p {
  color: blue;
  font-size: 18px;
}

In this example:
- p is the selector.
- color is a property.
- blue is its value.
- font-size controls text size.

CSS rules are written using selectors and declaration blocks.
          `,
          keyTerms: [
            {term: "CSS", definition: "Cascading Style Sheets."},
            {term: "Selector", definition: "A pattern used to select HTML elements for styling."},
            {term: "Property", definition: "The style feature being changed."},
            {term: "Value", definition: "The setting assigned to a CSS property."}
          ],
          example: "Create a style.css file and use it to change the colour, font size and background of a page.",
          activity: "Style a page with a heading, paragraph and button using an external CSS file.",
          questions: [
            {question: "What does CSS stand for?", answer: "Cascading Style Sheets."},
            {question: "What is CSS used for?", answer: "It controls the appearance and layout of web pages."},
            {question: "What is an external stylesheet?", answer: "A separate CSS file linked to an HTML document."}
          ]
        },
        {
          id: "lesson-8",
          title: "CSS Selectors, Colours and Fonts",
          explanation: `
CSS selectors identify which HTML elements should receive styles.

ELEMENT SELECTOR

p {
  color: green;
}

This selects all paragraph elements.

CLASS SELECTOR

.card {
  padding: 20px;
}

A class selector begins with a dot.

ID SELECTOR

#header {
  background: black;
}

An ID selector begins with a hash symbol.

COLOURS

CSS supports named colours, hexadecimal values, RGB and other colour formats.

Examples:

color: navy;
background-color: #f2f2f2;

FONTS

The font-family property selects a font.

font-family: Arial, sans-serif;

Other useful text properties include:
- font-size
- font-weight
- text-align
- line-height
- text-decoration

Good typography improves readability. Use clear text sizes and sufficient contrast between text and background.
          `,
          keyTerms: [
            {term: "Element Selector", definition: "A selector targeting HTML elements by their tag name."},
            {term: "Class Selector", definition: "A selector targeting elements with a particular class."},
            {term: "ID Selector", definition: "A selector targeting an element with a particular ID."},
            {term: "Typography", definition: "The arrangement and appearance of text."}
          ],
          example: ".title { color: navy; font-size: 28px; }\n.card { background-color: #eeeeee; }",
          activity: "Create three CSS selectors: an element selector, a class selector and an ID selector.",
          questions: [
            {question: "Which symbol begins a class selector?", answer: "A dot (.)."},
            {question: "Which symbol begins an ID selector?", answer: "A hash (#)."},
            {question: "Which CSS property selects the font?", answer: "font-family."}
          ]
        },
        {
          id: "lesson-9",
          title: "CSS Box Model and Layout",
          explanation: `
The CSS box model explains how space around an HTML element is calculated.

THE FOUR MAIN PARTS

1. Content: The actual text, image or other content.
2. Padding: Space between content and border.
3. Border: The line surrounding padding and content.
4. Margin: Space outside the border.

Example:

.card {
  width: 250px;
  padding: 20px;
  border: 1px solid black;
  margin: 15px;
}

BOX SIZING

The box-sizing property affects how element dimensions are calculated.

box-sizing: border-box;

This makes the declared width include content, padding and border.

LAYOUT

CSS provides different layout systems.

Flexbox is useful for arranging items along a row or column.

Grid is useful for arranging content in rows and columns.

Example:

.container {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}

A good layout should be organised and easy to navigate.
          `,
          keyTerms: [
            {term: "Content", definition: "The actual material inside an element."},
            {term: "Padding", definition: "Space between content and border."},
            {term: "Border", definition: "The boundary around an element."},
            {term: "Margin", definition: "Space outside an element's border."},
            {term: "Flexbox", definition: "A CSS layout system for flexible arrangements."}
          ],
          example: "Create three cards using padding, borders, margins and Flexbox.",
          activity: "Build a simple page containing three boxes and experiment with padding and margin.",
          questions: [
            {question: "Name the four parts of the CSS box model.", answer: "Content, padding, border and margin."},
            {question: "What is padding?", answer: "Space between content and border."},
            {question: "What is Flexbox useful for?", answer: "Arranging items in flexible rows or columns."}
          ]
        },
        {
          id: "lesson-10",
          title: "Responsive Web Design and Final Project",
          explanation: `
Responsive web design allows a website to adapt to different screen sizes and devices.

A responsive website should work well on:
- Smartphones.
- Tablets.
- Laptops.
- Desktop computers.

IMPORTANT TECHNIQUES

1. Viewport metadata:
Use the viewport meta tag in the HTML head.

2. Flexible layouts:
Use percentages, Flexbox and Grid where appropriate.

3. Responsive images:
Make images fit their containers.

img {
  max-width: 100%;
  height: auto;
}

4. Media queries:
Use media queries to apply different styles at different screen widths.

@media (max-width: 600px) {
  .container {
    flex-direction: column;
  }
}

FINAL PROJECT

Build a simple educational website for HG Academy.

Your website should contain:
- A main heading.
- An introduction.
- A navigation menu.
- A courses section.
- Images with meaningful alt text.
- A contact section.
- Responsive styling.

PROJECT CHECKLIST

- HTML document is correctly structured.
- Headings follow a logical order.
- Links work.
- Images display correctly.
- CSS is organised.
- The page works on a mobile screen.
- Text is readable.
- Form fields have labels where needed.

This project demonstrates your ability to combine HTML and CSS.
          `,
          keyTerms: [
            {term: "Responsive Design", definition: "A design approach that adapts to different screen sizes."},
            {term: "Media Query", definition: "A CSS rule that applies styles under specified conditions."},
            {term: "Flexible Layout", definition: "A layout that can adjust to available space."},
            {term: "Viewport", definition: "The visible area of a web page."}
          ],
          example: "Create a course page that displays three course cards on a wide screen and stacks them vertically on a narrow screen.",
          activity: "Build a responsive educational website using HTML and CSS. Test it on both a phone and a computer.",
          questions: [
            {question: "What is responsive web design?", answer: "Designing web pages to adapt to different screen sizes."},
            {question: "What is a media query?", answer: "A CSS rule that applies styles based on conditions such as screen width."},
            {question: "Which CSS rule helps images fit their containers?", answer: "max-width: 100%; height: auto;"},
            {question: "What is the purpose of the final project?", answer: "To demonstrate the ability to combine HTML and CSS to build a web page."}
          ]
        }
      ],
      finalAssessment: [
        {question: "What does HTML stand for?", answer: "HyperText Markup Language."},
        {question: "What is the purpose of CSS?", answer: "To control the appearance and layout of web pages."},
        {question: "Which element creates a hyperlink?", answer: "<a>."},
        {question: "Which element creates a paragraph?", answer: "<p>."},
        {question: "What is the purpose of the alt attribute?", answer: "It provides a text description of an image."},
        {question: "What does the required attribute do in a form?", answer: "It indicates that a field must be completed."},
        {question: "What is a class selector?", answer: "A CSS selector that targets elements with a specified class."},
        {question: "Name the four parts of the CSS box model.", answer: "Content, padding, border and margin."},
        {question: "What is responsive design?", answer: "A design approach that adapts to different screen sizes."},
        {question: "Why should HTML and CSS be organised properly?", answer: "Good organisation improves readability, accessibility and maintenance."}
      ],
      summary: "This course introduces HTML and CSS. Students learn document structure, text, links, images, lists, tables, forms, selectors, typography, the box model and responsive design. The final project allows students to build a basic educational website."
    },

    {
      id: "javascript-programming",
      title: "JavaScript Programming",
      faculty: "Computer Engineering",
      level: "Beginner",
      duration: "10 Lessons",

      objectives: [
        "Understand what JavaScript is and why it is used.",
        "Add JavaScript to HTML pages.",
        "Work with variables, constants and data types.",
        "Perform calculations using operators.",
        "Use conditions and loops to control programs.",
        "Create reusable functions.",
        "Understand arrays and objects.",
        "Interact with HTML elements using the DOM.",
        "Build a simple interactive web application."
      ],

      lessons: [
        {
          title: "Lesson 1: Introduction to JavaScript",
          explanation: "JavaScript is a programming language used to make websites interactive. HTML provides the structure of a webpage, CSS controls its appearance, while JavaScript controls behaviour. For example, JavaScript can respond when a visitor clicks a button, enters information into a form or opens a menu. It is also used in server-side development, mobile applications and other software projects.",
          keyTerms: {
            "JavaScript": "A programming language used to create interactive features.",
            "Browser": "Software used to open and view websites.",
            "Interactive": "Something that responds to a user's action.",
            "Program": "A set of instructions given to a computer."
          },
          example: "alert('Welcome to HG ACADEMY!');",
          activity: "Write down three ways JavaScript can make a website more useful. Then explain the difference between HTML, CSS and JavaScript.",
          questions: [
            {
              question: "What is JavaScript?",
              answer: "It is a programming language used to create interactive and dynamic applications."
            },
            {
              question: "What does JavaScript do on a website?",
              answer: "It controls interactive behaviour and responds to user actions."
            }
          ]
        },
        {
          title: "Lesson 2: Adding JavaScript to HTML",
          explanation: "JavaScript can be added to an HTML document using the script element. It can be written directly inside the HTML file or placed in a separate file with a .js extension. External JavaScript files help developers organise larger projects. The script element can use the src attribute to connect an external file. When using a separate file, placing the script near the end of the body helps ensure that the page elements are available before the script runs.",
          keyTerms: {
            "script": "An HTML element used to include JavaScript.",
            "External file": "A separate file connected to another document.",
            "src": "An attribute that specifies a file location.",
            "Extension": "The ending of a filename, such as .js."
          },
          example: "<script src='app.js'></script>",
          activity: "Create an HTML file and an app.js file. Connect app.js to the HTML file and write a console message inside it.",
          questions: [
            {
              question: "Which HTML element connects JavaScript?",
              answer: "The script element."
            },
            {
              question: "What is the extension of a JavaScript file?",
              answer: ".js"
            }
          ]
        },
        {
          title: "Lesson 3: Variables and Constants",
          explanation: "Variables are used to store information that a program may need later. JavaScript provides let and const for declaring variables. Use let when a value may need to change. Use const when a variable should not be reassigned. Variable names should be meaningful and should not contain spaces. Good names make programs easier to understand and maintain.",
          keyTerms: {
            "Variable": "A named place used to store a value.",
            "let": "A keyword for declaring a variable that can be reassigned.",
            "const": "A keyword for declaring a variable that cannot be reassigned.",
            "Assignment": "Giving a value to a variable."
          },
          example: "let studentName = 'Hassan';\nlet score = 75;\nconst academy = 'HG ACADEMY';\nscore = 85;\nconsole.log(studentName, score, academy);",
          activity: "Create variables for your name, age and favourite subject. Use const for a value that should not be reassigned.",
          questions: [
            {
              question: "What is a variable?",
              answer: "A named place for storing information in a program."
            },
            {
              question: "What is the difference between let and const?",
              answer: "A let variable can be reassigned, while a const variable cannot be reassigned."
            }
          ]
        },
        {
          title: "Lesson 4: JavaScript Data Types",
          explanation: "A data type describes the kind of value stored in a variable. Common JavaScript data types include strings, numbers, booleans, undefined, null, objects and arrays. A string represents text and is written inside quotation marks. Numbers represent numerical values. A boolean has only two possible values: true or false. Understanding data types helps developers select the correct operations for their information.",
          keyTerms: {
            "String": "Text written inside quotation marks.",
            "Number": "A numerical value.",
            "Boolean": "A value that is either true or false.",
            "Undefined": "A variable that has been declared but has no assigned value.",
            "Null": "An intentional representation of no value.",
            "Array": "An ordered collection of values.",
            "Object": "A collection of related information stored as properties."
          },
          example: "let name = 'Amina';\nlet age = 20;\nlet registered = true;\nlet result;\nlet emptyValue = null;\nconsole.log(typeof name);\nconsole.log(typeof age);\nconsole.log(typeof registered);",
          activity: "Create five variables using different data types. Use console.log() to display their values and typeof to examine their types.",
          questions: [
            {
              question: "What data type represents text?",
              answer: "String."
            },
            {
              question: "What are the two Boolean values?",
              answer: "true and false."
            }
          ]
        },
        {
          title: "Lesson 5: Operators and Calculations",
          explanation: "Operators are symbols used to perform actions on values. Arithmetic operators perform calculations such as addition, subtraction, multiplication and division. Comparison operators compare two values and produce a Boolean result. Logical operators combine or reverse conditions. JavaScript also supports assignment operators for giving or updating variable values. These tools are useful for calculating prices, checking scores and building application features.",
          keyTerms: {
            "Arithmetic operator": "A symbol used for mathematical calculations.",
            "Comparison operator": "An operator used to compare values.",
            "Logical operator": "An operator used to combine conditions.",
            "Addition": "Combining two numerical values.",
            "Remainder": "The value left after division."
          },
          example: "let price = 500;\nlet quantity = 3;\nlet total = price * quantity;\nconsole.log(total);\nconsole.log(10 > 5);\nconsole.log(10 === 10);",
          activity: "Create a simple shopping calculation using price, quantity and total. Display the result in the console.",
          questions: [
            {
              question: "Which operator is used for multiplication?",
              answer: "The asterisk (*) operator."
            },
            {
              question: "What does === do?",
              answer: "It checks whether two values are equal in value and type."
            }
          ]
        },
        {
          title: "Lesson 6: Conditional Statements",
          explanation: "Conditional statements allow a program to make decisions. The if statement runs a block of code when a condition is true. The else statement provides another action when the condition is false. The else if statement allows a program to test additional conditions. Conditions are useful in registration systems, examination applications and other software. For example, a program can check whether a student's score meets a defined pass mark.",
          keyTerms: {
            "Condition": "A statement that can be evaluated as true or false.",
            "if": "A keyword used to test a condition.",
            "else": "A block used when an earlier condition is false.",
            "else if": "A way to test another condition."
          },
          example: "let score = 75;\n\nif (score >= 70) {\n  console.log('Excellent');\n} else if (score >= 50) {\n  console.log('Good');\n} else {\n  console.log('Keep practising');\n}",
          activity: "Write a program that checks a student's score and displays a suitable message for different score ranges.",
          questions: [
            {
              question: "What is the purpose of an if statement?",
              answer: "It allows a program to execute code when a condition is true."
            },
            {
              question: "When does else run?",
              answer: "When the preceding condition is false."
            }
          ]
        },
        {
          title: "Lesson 7: Loops and Repetition",
          explanation: "Loops allow a program to repeat instructions without writing the same code many times. A for loop is commonly used when the number of repetitions is known. A while loop continues as long as its condition remains true. A loop must be designed carefully so that it can eventually stop. Loops are useful for displaying lists, processing records and repeating calculations.",
          keyTerms: {
            "Loop": "A programming structure that repeats instructions.",
            "for": "A loop commonly used when the number of repetitions is known.",
            "while": "A loop that continues while a condition is true.",
            "Iteration": "One repetition of a loop."
          },
          example: "for (let i = 1; i <= 5; i++) {\n  console.log('Number: ' + i);\n}",
          activity: "Write a for loop that displays numbers from 1 to 10. Then explain how the loop starts, checks its condition and updates its counter.",
          questions: [
            {
              question: "What is a loop?",
              answer: "A structure that repeats a block of instructions."
            },
            {
              question: "Why must a loop have a stopping condition?",
              answer: "To prevent it from repeating forever unintentionally."
            }
          ]
        },
        {
          title: "Lesson 8: Functions",
          explanation: "A function is a reusable block of code designed to perform a particular task. Functions help developers organise programs and avoid unnecessary repetition. A function can receive information through parameters and can return a result. A function is executed when it is called. Functions are used in almost every type of application, from simple calculators to large business systems.",
          keyTerms: {
            "Function": "A reusable block of code.",
            "Parameter": "A named input accepted by a function.",
            "Argument": "The actual value supplied when calling a function.",
            "Return": "A statement that sends a result back from a function.",
            "Call": "The act of running a function."
          },
          example: "function addNumbers(a, b) {\n  return a + b;\n}\n\nlet answer = addNumbers(10, 5);\nconsole.log(answer);",
          activity: "Create a function that receives two numbers and returns their sum. Test it with different values.",
          questions: [
            {
              question: "Why are functions useful?",
              answer: "They make code reusable, organised and easier to maintain."
            },
            {
              question: "What does return do?",
              answer: "It sends a result back from a function."
            }
          ]
        },
        {
          title: "Lesson 9: Arrays and Objects",
          explanation: "Arrays and objects are used to organise related information. An array stores an ordered collection of values. Each item has an index, beginning from zero. An object stores information using named properties. For example, an array can store a list of student names, while an object can store one student's name, course and level. These structures are important when developing websites and applications that manage information.",
          keyTerms: {
            "Array": "An ordered collection of values.",
            "Index": "The position of an item in an array.",
            "Object": "A collection of named properties and values.",
            "Property": "A named piece of information inside an object.",
            "Length": "The number of items in an array or characters in a string."
          },
          example: "let students = ['Amina', 'Musa', 'Hassan'];\nconsole.log(students[0]);\n\nlet student = {\n  name: 'Amina',\n  course: 'Computer Engineering',\n  level: 'Beginner'\n};\nconsole.log(student.name);",
          activity: "Create an array containing five course names. Then create an object containing a student's name, course and learning level.",
          questions: [
            {
              question: "What index does the first array item have?",
              answer: "Index zero."
            },
            {
              question: "How does an object organise information?",
              answer: "It stores information as named properties and values."
            }
          ]
        },
        {
          title: "Lesson 10: DOM Manipulation and Final Project",
          explanation: "The Document Object Model, known as the DOM, represents an HTML page as a structure that JavaScript can access and modify. Developers can use document.querySelector() to select an element and change its text using textContent. JavaScript can also respond to events such as button clicks using addEventListener(). These features make it possible to build interactive websites. For the final project, students will create a simple welcome page with a button that changes a message when clicked.",
          keyTerms: {
            "DOM": "A programming representation of an HTML document.",
            "document": "An object that represents the webpage.",
            "querySelector": "A method used to select an HTML element.",
            "textContent": "A property used to read or change an element's text.",
            "Event": "An action or occurrence, such as a button click.",
            "addEventListener": "A method used to respond to events."
          },
          example: "<p id='message'>Welcome to HG ACADEMY</p>\n<button id='changeButton'>Click Me</button>\n\n<script>\nconst message = document.querySelector('#message');\nconst button = document.querySelector('#changeButton');\n\nbutton.addEventListener('click', function() {\n  message.textContent = 'Keep learning and growing!';\n});\n</script>",
          activity: "Build a small webpage containing a heading, a paragraph and a button. Use JavaScript so that clicking the button changes the paragraph text. Test your project in a browser.",
          questions: [
            {
              question: "What does DOM mean?",
              answer: "Document Object Model."
            },
            {
              question: "Which method can respond to a button click?",
              answer: "addEventListener()."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "What is JavaScript mainly used for on websites?",
          answer: "Creating interactive and dynamic behaviour."
        },
        {
          question: "What is the extension of a JavaScript file?",
          answer: ".js"
        },
        {
          question: "Which keyword declares a variable that can be reassigned?",
          answer: "let"
        },
        {
          question: "Which data type represents true or false?",
          answer: "Boolean."
        },
        {
          question: "Which operator performs multiplication?",
          answer: "*"
        },
        {
          question: "Which statement is used to make decisions?",
          answer: "if"
        },
        {
          question: "What is the purpose of a loop?",
          answer: "To repeat instructions."
        },
        {
          question: "What is a function?",
          answer: "A reusable block of code."
        },
        {
          question: "What is the first index of an array?",
          answer: "Zero."
        },
        {
          question: "What does DOM stand for?",
          answer: "Document Object Model."
        }
      ],

      summary: "This course introduces JavaScript programming from the beginning. Students learn how JavaScript works with HTML, variables, constants, data types, operators, conditions, loops, functions, arrays, objects and DOM manipulation. The final project provides an opportunity to create a simple interactive webpage."
    },
