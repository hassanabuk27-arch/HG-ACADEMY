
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

    {
      id: "python-programming",
      title: "Python Programming",
      faculty: "Computer Engineering",
      level: "Beginner",
      duration: "10 Lessons",

      objectives: [
        "Understand Python and its applications.",
        "Install and use a Python development environment.",
        "Understand Python syntax and indentation.",
        "Work with variables and data types.",
        "Use operators and expressions.",
        "Make decisions using conditional statements.",
        "Repeat tasks using loops.",
        "Create reusable functions.",
        "Work with lists and dictionaries.",
        "Build a simple Python project."
      ],

      lessons: [
        {
          title: "Lesson 1: Introduction to Python",
          explanation: "Python is a popular high-level programming language known for its readable syntax. It is used in web development, data analysis, artificial intelligence, automation, scientific computing and education. A programming language allows humans to write instructions that a computer can execute through an interpreter or other software tools. Python is suitable for beginners because many of its instructions are written in a way that is easy to understand.",
          keyTerms: {
            "Python": "A general-purpose programming language.",
            "Programming": "The process of writing instructions for computers.",
            "Syntax": "The rules that determine how code is written.",
            "Interpreter": "Software that executes program instructions.",
            "Application": "A software program designed to perform tasks."
          },
          example: "print('Welcome to HG ACADEMY!')",
          activity: "Research three areas where Python is used. Write a short explanation of why Python is useful to beginners.",
          questions: [
            {
              question: "What is Python?",
              answer: "Python is a high-level, general-purpose programming language."
            },
            {
              question: "Mention two areas where Python is used.",
              answer: "Web development and data analysis."
            }
          ]
        },
        {
          title: "Lesson 2: Setting Up Python and Writing Your First Program",
          explanation: "To write Python programs, a learner needs a suitable development environment. This may be a computer with Python installed or an online Python editor. Python files commonly use the .py extension. The print() function displays information on the screen. A programmer can begin with a simple message and gradually develop more complex programs. It is important to save files with meaningful names and practise running code regularly.",
          keyTerms: {
            "Development environment": "A tool or collection of tools used to write and run code.",
            "Editor": "Software used to write and modify program files.",
            "print()": "A Python function that displays output.",
            ".py": "The common file extension for Python programs.",
            "Output": "Information produced by a program."
          },
          example: "print('My first Python program')\nprint('I am learning programming.')",
          activity: "Open a Python editor or online Python environment. Write a program that displays your name, academy and favourite subject.",
          questions: [
            {
              question: "Which function displays output in Python?",
              answer: "print()"
            },
            {
              question: "What is the common extension of Python files?",
              answer: ".py"
            }
          ]
        },
        {
          title: "Lesson 3: Variables and Data Types",
          explanation: "A variable is a name used to store a value in a program. Python creates a variable when a value is assigned to a name. Common data types include strings, integers, floating-point numbers and booleans. A string stores text, an integer stores a whole number, a float stores a decimal number and a boolean stores either True or False. Python can identify the type of a value using the type() function.",
          keyTerms: {
            "Variable": "A named reference to a value.",
            "String": "Text data enclosed in quotation marks.",
            "Integer": "A whole number.",
            "Float": "A number that can contain a decimal part.",
            "Boolean": "A value that is either True or False.",
            "type()": "A function that identifies a value's data type."
          },
          example: "student_name = 'Amina'\nage = 20\nfee = 25000.50\nregistered = True\n\nprint(student_name)\nprint(type(age))\nprint(type(fee))\nprint(type(registered))",
          activity: "Create four variables representing a student's name, age, school fee and registration status. Display each value and its data type.",
          questions: [
            {
              question: "What is a variable?",
              answer: "A named reference used to store or access a value."
            },
            {
              question: "Which data type stores decimal numbers?",
              answer: "Float."
            }
          ]
        },
        {
          title: "Lesson 4: Operators and Expressions",
          explanation: "Operators are symbols used to perform operations on values. Arithmetic operators perform calculations such as addition, subtraction, multiplication and division. Comparison operators compare values and produce True or False. Logical operators combine conditions. Assignment operators assign or update values. Expressions combine values and operators to produce a result. These concepts are important in calculators, business applications and data processing.",
          keyTerms: {
            "Operator": "A symbol that performs an operation.",
            "Expression": "A combination of values and operators that produces a result.",
            "Arithmetic": "Mathematical operations such as addition and division.",
            "Comparison": "Checking the relationship between two values.",
            "Logical operator": "An operator used to combine conditions."
          },
          example: "price = 500\nquantity = 4\ntotal = price * quantity\n\nprint('Total:', total)\nprint(10 > 5)\nprint(10 == 10)",
          activity: "Create a simple shopping calculator. Store the price and quantity in variables, calculate the total and display the result.",
          questions: [
            {
              question: "Which operator performs division?",
              answer: "/"
            },
            {
              question: "What does == check?",
              answer: "It checks whether two values are equal."
            }
          ]
        },
        {
          title: "Lesson 5: Conditional Statements",
          explanation: "Conditional statements allow Python programs to make decisions. The if statement checks a condition and executes its code when the condition is True. The elif statement checks another condition if an earlier condition was not satisfied. The else statement handles the remaining situation. Python uses indentation to show which instructions belong to a conditional block. Conditions are useful in grading systems, registration applications and business calculations.",
          keyTerms: {
            "if": "A statement that checks a condition.",
            "elif": "A statement used to check an additional condition.",
            "else": "A block that runs when earlier conditions are not satisfied.",
            "Indentation": "Spaces at the beginning of a line that define code structure.",
            "Condition": "An expression that evaluates to True or False."
          },
          example: "score = 75\n\nif score >= 70:\n    print('Excellent')\nelif score >= 50:\n    print('Good')\nelse:\n    print('Keep practising')",
          activity: "Write a program that checks a student's score and displays a message for excellent, good or beginner-level performance.",
          questions: [
            {
              question: "Which keyword checks a condition?",
              answer: "if"
            },
            {
              question: "Why is indentation important in Python?",
              answer: "It defines code blocks and helps Python understand the program structure."
            }
          ]
        },
        {
          title: "Lesson 6: Loops in Python",
          explanation: "Loops allow a program to repeat instructions. Python provides for loops and while loops. A for loop is commonly used to process items in a sequence or repeat an operation a known number of times. A while loop repeats as long as its condition remains True. The range() function can generate a sequence of numbers for a for loop. A programmer should ensure that while-loop conditions can eventually become False to avoid unintended endless repetition.",
          keyTerms: {
            "Loop": "A structure used to repeat instructions.",
            "for": "A loop used to process items in a sequence.",
            "while": "A loop that continues while a condition is True.",
            "range()": "A function that generates a sequence of numbers.",
            "Iteration": "One repetition of a loop."
          },
          example: "for number in range(1, 6):\n    print(number)\n\ncount = 1\nwhile count <= 3:\n    print('Learning Python')\n    count += 1",
          activity: "Write a for loop that displays numbers from 1 to 10. Then write a while loop that displays a message three times.",
          questions: [
            {
              question: "What is the purpose of a loop?",
              answer: "To repeat instructions."
            },
            {
              question: "Which function can generate a number sequence?",
              answer: "range()"
            }
          ]
        },
        {
          title: "Lesson 7: Functions in Python",
          explanation: "A function is a reusable block of code that performs a particular task. Python functions are created using the def keyword. A function may receive information through parameters and may return a result using return. Functions make programs easier to organise, test and maintain. Instead of writing the same calculation many times, a programmer can create one function and call it whenever the calculation is needed.",
          keyTerms: {
            "Function": "A reusable block of code.",
            "def": "The keyword used to define a function.",
            "Parameter": "A named input accepted by a function.",
            "Argument": "A value supplied when a function is called.",
            "return": "A statement that sends a result back."
          },
          example: "def add_numbers(a, b):\n    return a + b\n\nresult = add_numbers(10, 5)\nprint(result)",
          activity: "Create a function named calculate_total that accepts price and quantity and returns their product.",
          questions: [
            {
              question: "Which keyword defines a Python function?",
              answer: "def"
            },
            {
              question: "What does return do?",
              answer: "It sends a result back from a function."
            }
          ]
        },
        {
          title: "Lesson 8: Lists and Dictionaries",
          explanation: "Lists and dictionaries help programmers organise information. A list stores multiple items in an ordered collection. List positions begin at index zero, and list items can be accessed or updated. A dictionary stores information as key-value pairs. For example, a list can store several student names, while a dictionary can store one student's name, course and registration status. These structures are commonly used when developing information systems.",
          keyTerms: {
            "List": "An ordered collection of items.",
            "Index": "The position of an item in a list.",
            "Dictionary": "A collection of key-value pairs.",
            "Key": "A name used to identify a dictionary value.",
            "Value": "The information associated with a key."
          },
          example: "students = ['Amina', 'Musa', 'Hassan']\nprint(students[0])\n\nstudent = {\n    'name': 'Amina',\n    'course': 'Computer Engineering',\n    'registered': True\n}\nprint(student['name'])",
          activity: "Create a list containing five course names. Create a dictionary containing a student's name, course and registration status.",
          questions: [
            {
              question: "What is the first index in a Python list?",
              answer: "Zero."
            },
            {
              question: "How does a dictionary store information?",
              answer: "It stores information as key-value pairs."
            }
          ]
        },
        {
          title: "Lesson 9: Working with Strings and Files",
          explanation: "Strings are used to store and process text. Python provides methods such as upper(), lower(), strip() and replace() for working with strings. Programs can also read information from files and write information to files. The open() function is used to access a file. The with statement is recommended because it helps manage the file after the operation is completed. File operations should use appropriate filenames and permissions.",
          keyTerms: {
            "String method": "A built-in operation that works with text.",
            "upper()": "Converts letters to uppercase.",
            "lower()": "Converts letters to lowercase.",
            "File": "A named location where information can be stored.",
            "open()": "A function used to open a file.",
            "with": "A statement that manages resources such as files."
          },
          example: "name = '  HG Academy  '\nprint(name.strip())\nprint(name.upper())\n\nwith open('notes.txt', 'w') as file:\n    file.write('I am learning Python.')\n\nwith open('notes.txt', 'r') as file:\n    content = file.read()\n    print(content)",
          activity: "Write a program that changes a sentence to uppercase and lowercase. Then create a small text file, write a sentence into it and read the sentence back.",
          questions: [
            {
              question: "Which method converts text to uppercase?",
              answer: "upper()"
            },
            {
              question: "Which function opens a file?",
              answer: "open()"
            }
          ]
        },
        {
          title: "Lesson 10: Final Python Project",
          explanation: "A final project combines the skills learned throughout the course. Students will create a simple student information program. The program will store a student's name and course, accept a score, use a conditional statement to display a performance message and use a function to calculate a result. This project demonstrates how variables, data types, input, output, conditions and functions work together in a practical application. It is an educational project and can be improved later by adding lists, dictionaries and file storage.",
          keyTerms: {
            "Project": "A practical task that combines several programming skills.",
            "input()": "A function that receives information from a user.",
            "Integration": "Combining different parts into one working program.",
            "Testing": "Checking whether a program behaves as expected.",
            "Debugging": "Finding and correcting problems in code."
          },
          example: "def get_result(score):\n    if score >= 70:\n        return 'Excellent'\n    elif score >= 50:\n        return 'Good'\n    return 'Keep practising'\n\nname = input('Enter student name: ')\ncourse = input('Enter course: ')\nscore = float(input('Enter score: '))\n\nprint('Student:', name)\nprint('Course:', course)\nprint('Performance:', get_result(score))",
          activity: "Build the student information program. Test it using different names, courses and scores. Check that the correct message appears for each score.",
          questions: [
            {
              question: "What is debugging?",
              answer: "Finding and correcting problems in a program."
            },
            {
              question: "Why is a final project useful?",
              answer: "It allows students to combine and practise the skills they have learned."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "What type of programming language is Python?",
          answer: "A high-level, general-purpose programming language."
        },
        {
          question: "Which function displays output?",
          answer: "print()"
        },
        {
          question: "What is the common Python file extension?",
          answer: ".py"
        },
        {
          question: "Which data type stores whole numbers?",
          answer: "Integer."
        },
        {
          question: "Which keyword is used for conditional decisions?",
          answer: "if"
        },
        {
          question: "Name two types of loops in Python.",
          answer: "for and while."
        },
        {
          question: "Which keyword defines a function?",
          answer: "def"
        },
        {
          question: "What is a list?",
          answer: "An ordered collection of items."
        },
        {
          question: "How does a dictionary organise data?",
          answer: "Using key-value pairs."
        },
        {
          question: "What is debugging?",
          answer: "Finding and correcting errors in a program."
        }
      ],

      summary: "This course introduces Python programming for beginners. Students learn Python syntax, development environments, variables, data types, operators, conditional statements, loops, functions, lists, dictionaries, strings and file handling. The final project combines these concepts in a simple student information program."
    },

    {
      id: "web-development",
      title: "Web Development",
      faculty: "Computer Engineering",
      level: "Beginner",
      duration: "10 Lessons",

      objectives: [
        "Understand web development and how websites work.",
        "Understand frontend and backend development.",
        "Learn how browsers and web servers communicate.",
        "Understand domains, hosting and URLs.",
        "Organise website project files.",
        "Create webpages using HTML, CSS and JavaScript.",
        "Understand responsive website design.",
        "Learn basic website accessibility.",
        "Understand website testing and debugging.",
        "Build and publish a simple educational website."
      ],

      lessons: [
        {
          title: "Lesson 1: Introduction to Web Development",
          explanation: "Web development is the process of creating and maintaining websites and web applications. Websites can provide information, education, entertainment, communication and business services. A website may contain text, images, videos, forms and interactive features. Web developers use different technologies to create these experiences. HTML provides structure, CSS controls appearance and JavaScript adds interactive behaviour. Web development requires planning, coding, testing and regular maintenance.",
          keyTerms: {
            "Web development": "The process of creating and maintaining websites.",
            "Website": "A collection of related webpages available on the internet.",
            "Webpage": "A single document displayed in a web browser.",
            "Web application": "A website that provides interactive services or functions.",
            "Developer": "A person who creates or maintains software."
          },
          example: "<h1>Welcome to HG ACADEMY</h1>\n<p>Learn Today. Build Tomorrow.</p>",
          activity: "Identify three websites you use. Write down their purpose and describe two features available on each website.",
          questions: [
            {
              question: "What is web development?",
              answer: "It is the process of creating and maintaining websites and web applications."
            },
            {
              question: "What is a webpage?",
              answer: "A single document displayed in a web browser."
            }
          ]
        },
        {
          title: "Lesson 2: Frontend and Backend Development",
          explanation: "Web development is commonly divided into frontend and backend development. Frontend development focuses on the parts of a website that users see and interact with. It commonly uses HTML, CSS and JavaScript. Backend development handles server-side operations such as processing requests, managing data and applying application rules. A database may store user accounts, posts, products or other information. Frontend and backend components communicate to provide a complete application. Some developers work across both areas and are called full-stack developers.",
          keyTerms: {
            "Frontend": "The user-facing part of a website or application.",
            "Backend": "The server-side part that processes application operations.",
            "Full-stack": "Development work involving both frontend and backend.",
            "Server": "A computer or software system that provides services to clients.",
            "Database": "An organised collection of information."
          },
          example: "Frontend: HTML, CSS and JavaScript.\nBackend: Server logic, authentication and database operations.",
          activity: "Draw a simple diagram showing a visitor using a website, the frontend communicating with a backend and the backend accessing a database.",
          questions: [
            {
              question: "What does frontend development focus on?",
              answer: "The parts of a website users see and interact with."
            },
            {
              question: "What does backend development handle?",
              answer: "Server-side processing, application logic and data operations."
            }
          ]
        },
        {
          title: "Lesson 3: How the Web Works",
          explanation: "When a visitor enters a website address, the browser uses the internet to locate the appropriate server. The browser sends a request, and the server responds with information such as HTML, CSS, JavaScript, images or data. The browser processes these resources and displays the webpage. HTTP and HTTPS are communication protocols used on the web. HTTPS provides encrypted communication between a browser and a website. Understanding this process helps developers identify problems involving websites, servers and network connections.",
          keyTerms: {
            "Browser": "Software used to access websites.",
            "Web server": "A system that responds to website requests.",
            "Request": "A message sent to ask for a resource or service.",
            "Response": "The information returned after a request.",
            "HTTP": "A protocol used for communication on the web.",
            "HTTPS": "HTTP communication protected using encryption."
          },
          example: "Visitor enters a URL\n        ↓\nBrowser sends a request\n        ↓\nWeb server processes it\n        ↓\nServer sends a response\n        ↓\nBrowser displays the webpage",
          activity: "Explain in your own words what happens after someone enters a website address into a browser.",
          questions: [
            {
              question: "What is a web server?",
              answer: "A system that receives and responds to website requests."
            },
            {
              question: "Why is HTTPS important?",
              answer: "It protects communication between the browser and website through encryption."
            }
          ]
        },
        {
          title: "Lesson 4: Domains, URLs and Web Hosting",
          explanation: "A domain name is the human-readable address used to identify a website, such as example.com. A URL identifies a particular resource or location on the web and may include a protocol, domain and path. Web hosting is a service that makes website files available online. Developers can use different hosting providers depending on the needs of their projects. Before publishing a website, they should understand the provider's features, limitations, security and pricing.",
          keyTerms: {
            "Domain": "A readable name used to identify a website.",
            "URL": "The address of a resource on the web.",
            "Hosting": "A service that stores and serves website files.",
            "Path": "The part of a URL identifying a particular resource.",
            "DNS": "The system that helps translate domain names into network addresses."
          },
          example: "https://example.com/about\n\nProtocol: https\nDomain: example.com\nPath: /about",
          activity: "Choose three public websites and identify their protocol, domain and any visible page path.",
          questions: [
            {
              question: "What is a domain name?",
              answer: "A readable address used to identify a website."
            },
            {
              question: "What does web hosting provide?",
              answer: "A place and service for making website files available online."
            }
          ]
        },
        {
          title: "Lesson 5: Website Project Structure",
          explanation: "A well-organised project structure makes website development easier. A basic website may contain an index.html file, a styles.css file, a script.js file and folders for images or other resources. HTML files contain page structure, CSS files contain styling rules and JavaScript files contain interactive behaviour. Relative paths help connect files within a project. Meaningful filenames and organised folders make it easier to update and maintain a website as it grows.",
          keyTerms: {
            "index.html": "A common main webpage filename.",
            "styles.css": "A file commonly used for CSS rules.",
            "script.js": "A file commonly used for JavaScript code.",
            "Folder": "A location used to organise files.",
            "Relative path": "A file location described in relation to another file."
          },
          example: "my-website/\n  index.html\n  styles.css\n  script.js\n  images/\n    logo.png",
          activity: "Create a folder named my-website. Inside it, create index.html, styles.css and script.js. Add an images folder for future pictures.",
          questions: [
            {
              question: "What is the common main HTML filename?",
              answer: "index.html"
            },
            {
              question: "Why should website files be organised?",
              answer: "To make the project easier to understand, update and maintain."
            }
          ]
        },
        {
          title: "Lesson 6: Building a Website with HTML, CSS and JavaScript",
          explanation: "A simple website combines three important technologies. HTML creates headings, paragraphs, links, images and other elements. CSS controls colours, spacing, fonts and layouts. JavaScript adds behaviour such as responding to clicks and updating information. Keeping these responsibilities separate makes projects easier to maintain. Developers should use semantic HTML elements where possible and give their pages clear headings and useful content.",
          keyTerms: {
            "HTML": "The language used to structure webpage content.",
            "CSS": "The language used to style webpage elements.",
            "JavaScript": "A programming language used to add interactive behaviour.",
            "Semantic HTML": "HTML that uses meaningful elements to describe content.",
            "Style": "A visual rule controlling how an element appears."
          },
          example: "<h1>HG ACADEMY</h1>\n<p>Learn Today. Build Tomorrow.</p>\n<button id='welcome'>Click Here</button>\n\n<style>\n  body { font-family: Arial, sans-serif; }\n  h1 { color: navy; }\n</style>\n\n<script>\n  document.querySelector('#welcome')\n    .addEventListener('click', function() {\n      alert('Welcome to HG ACADEMY!');\n    });\n</script>",
          activity: "Create a webpage with a heading, paragraph and button. Style the page with CSS and make the button display a welcome message.",
          questions: [
            {
              question: "Which technology structures webpage content?",
              answer: "HTML."
            },
            {
              question: "Which technology adds interactive behaviour?",
              answer: "JavaScript."
            }
          ]
        },
        {
          title: "Lesson 7: Responsive Web Design",
          explanation: "Responsive web design helps a website adapt to different screen sizes and devices. A responsive page should remain readable and usable on mobile phones, tablets and desktop computers. Developers can use flexible layouts, relative measurements and CSS media queries. Images should fit within their containers, and navigation should remain easy to use on smaller screens. Testing on different screen sizes helps identify layout problems before a website is published.",
          keyTerms: {
            "Responsive design": "A design approach that adapts to different screen sizes.",
            "Viewport": "The visible area of a webpage on a device.",
            "Media query": "A CSS rule that applies styles under specified conditions.",
            "Flexible layout": "A layout that adjusts to available space.",
            "Mobile-friendly": "Designed to work well on mobile devices."
          },
          example: "img {\n  max-width: 100%;\n  height: auto;\n}\n\n.container {\n  width: 90%;\n  margin: auto;\n}\n\n@media (max-width: 600px) {\n  h1 {\n    font-size: 24px;\n  }\n}",
          activity: "Create a webpage and use a CSS media query to change the heading size on smaller screens. Preview it on a phone and a wider screen.",
          questions: [
            {
              question: "What is responsive web design?",
              answer: "A design approach that adapts a webpage to different screen sizes."
            },
            {
              question: "Which CSS feature can apply styles at different screen widths?",
              answer: "Media queries."
            }
          ]
        },
        {
          title: "Lesson 8: Website Accessibility and User Experience",
          explanation: "Accessibility means designing websites so that people with different abilities can use them. Developers should provide meaningful alternative text for informative images, use clear headings, label form fields and ensure that interactive elements can be used with a keyboard. Good colour contrast helps make text readable. User experience, often called UX, describes how people experience a product while using it. A clear layout, understandable language and predictable navigation help visitors complete tasks more easily.",
          keyTerms: {
            "Accessibility": "Designing digital services so that people with different abilities can use them.",
            "Alt text": "Text describing the purpose or content of an image.",
            "UX": "User experience: how a person experiences a product.",
            "Contrast": "The difference between visual elements, such as text and background.",
            "Keyboard navigation": "Using a keyboard to move through and operate a website."
          },
          example: "<label for='email'>Email address</label>\n<input id='email' type='email'>\n\n<img src='logo.png' alt='HG ACADEMY logo'>",
          activity: "Review a webpage and identify three improvements that could make it easier for people to read and navigate.",
          questions: [
            {
              question: "What is website accessibility?",
              answer: "Making websites usable by people with different abilities."
            },
            {
              question: "What is the purpose of alt text?",
              answer: "It provides a text description of an image."
            }
          ]
        },
        {
          title: "Lesson 9: Website Testing, Debugging and Security",
          explanation: "Testing helps developers check whether a website works as expected. They should inspect links, buttons, forms, page layouts and interactive features. Debugging is the process of finding and correcting problems. Browser developer tools can help identify errors in HTML, CSS and JavaScript. Basic security practices include using HTTPS, validating information on the server, protecting private data and keeping software dependencies updated. Developers should never expose passwords, private API credentials or secret keys in public website code.",
          keyTerms: {
            "Testing": "Checking whether software behaves as expected.",
            "Debugging": "Finding and correcting errors.",
            "Developer tools": "Browser features used to inspect and troubleshoot websites.",
            "Validation": "Checking whether information meets required rules.",
            "Dependency": "An external package or library used by a project.",
            "Credential": "Information used to access an account or system."
          },
          example: "function validateName(name) {\n  return typeof name === 'string' && name.trim().length > 0;\n}\n\nconsole.log(validateName('Amina'));\nconsole.log(validateName(''));",
          activity: "Test your practice webpage. Check all links and buttons, inspect the browser console and correct any errors you find.",
          questions: [
            {
              question: "What is debugging?",
              answer: "Finding and correcting errors in software."
            },
            {
              question: "Why should secret credentials not be published in website code?",
              answer: "Because unauthorised people may access systems or resources using them."
            }
          ]
        },
        {
          title: "Lesson 10: Final Project and Website Publishing",
          explanation: "The final project combines the skills learned throughout this course. Students will create a simple educational website containing a homepage, an introduction section, a list of courses and a contact section. The website should use HTML for structure, CSS for appearance and JavaScript for a simple interactive feature. Before publishing, students should test links, check mobile layouts, review content and remove private information. A static website can be published using a suitable hosting service. Publishing makes the website available to other people through a web address.",
          keyTerms: {
            "Deployment": "The process of making an application available to users.",
            "Static website": "A website served using files that do not require server-side page generation.",
            "Hosting provider": "A service that makes website files available online.",
            "Maintenance": "The process of updating and improving a website.",
            "Version control": "A system for tracking changes to project files."
          },
          example: "Project structure:\nHG-Academy-Site/\n  index.html\n  styles.css\n  script.js\n  images/\n\nProject sections:\n1. Home\n2. About\n3. Courses\n4. Contact",
          activity: "Build an educational website with four sections: Home, About, Courses and Contact. Make it responsive, test it on your phone and prepare it for publishing through a hosting service.",
          questions: [
            {
              question: "What is deployment?",
              answer: "Making an application available for people to use."
            },
            {
              question: "What should you check before publishing a website?",
              answer: "Its links, layout, responsiveness, functionality, content and security."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "What is web development?",
          answer: "The process of creating and maintaining websites and web applications."
        },
        {
          question: "What is frontend development?",
          answer: "Development of the user-facing part of a website."
        },
        {
          question: "What is backend development?",
          answer: "Development of server-side application operations."
        },
        {
          question: "What is HTTPS used for?",
          answer: "Encrypted communication between a browser and a website."
        },
        {
          question: "What is a domain name?",
          answer: "A readable address used to identify a website."
        },
        {
          question: "Which file commonly contains webpage structure?",
          answer: "index.html"
        },
        {
          question: "What is responsive design?",
          answer: "Design that adapts to different screen sizes."
        },
        {
          question: "What does accessibility mean?",
          answer: "Making websites usable by people with different abilities."
        },
        {
          question: "What is debugging?",
          answer: "Finding and correcting errors."
        },
        {
          question: "What is deployment?",
          answer: "Making a website or application available to users."
        }
      ],

      summary: "This course introduces the complete web development process. Students learn how websites work, frontend and backend development, web servers, domains, hosting, project structure, HTML, CSS, JavaScript, responsive design, accessibility, testing, debugging and publishing. The final project is a responsive educational website."
    },

    {
      id: "database-systems",
      title: "Database Systems",
      faculty: "Computer Engineering",
      level: "Beginner",
      duration: "10 Lessons",

      objectives: [
        "Understand databases and database management systems.",
        "Identify different types of databases.",
        "Understand tables, records and fields.",
        "Learn the basics of relational databases.",
        "Understand primary and foreign keys.",
        "Write basic SQL queries.",
        "Learn how to insert, update and retrieve data.",
        "Understand database relationships.",
        "Learn basic database security and backups.",
        "Design a simple student registration database."
      ],

      lessons: [
        {
          title: "Lesson 1: Introduction to Databases",
          explanation: "A database is an organised collection of information that can be stored, accessed, managed and updated. Databases are used by schools, hospitals, banks, businesses and government organisations. For example, an academy may use a database to store student names, courses, registration information and payment records. A database makes it easier to organise information than keeping many unrelated records manually. Database systems are important parts of modern software applications.",
          keyTerms: {
            "Database": "An organised collection of information.",
            "Data": "Facts or information that can be stored and processed.",
            "Record": "A collection of related information about one item.",
            "Database system": "A system used to store and manage data.",
            "Information": "Data organised to provide useful meaning."
          },
          example: "Student information:\nName: Amina\nCourse: Computer Engineering\nLevel: Beginner\nStatus: Registered",
          activity: "Write down five types of information an academy might need to store about its students.",
          questions: [
            {
              question: "What is a database?",
              answer: "An organised collection of information."
            },
            {
              question: "Mention two organisations that use databases.",
              answer: "Schools and banks."
            }
          ]
        },
        {
          title: "Lesson 2: Types of Databases",
          explanation: "Databases can be organised in different ways depending on the needs of an application. Relational databases store information in tables with relationships between them. Document databases store information in document-like structures. Key-value databases organise information using keys and associated values. Graph databases focus on connections between entities. Each type has advantages and limitations. Developers select a database based on the application's data structure, performance needs, scale and security requirements.",
          keyTerms: {
            "Relational database": "A database that organises data in related tables.",
            "Document database": "A database that stores information in document-like records.",
            "Key-value database": "A database that stores values associated with unique keys.",
            "Graph database": "A database designed to represent relationships and connections.",
            "Database model": "The structure used to organise information."
          },
          example: "Relational database:\nStudents table\nCourses table\nRegistrations table\n\nDocument database:\n{\n  name: 'Amina',\n  course: 'Computer Engineering'\n}",
          activity: "Research two database types and write down one possible application for each.",
          questions: [
            {
              question: "What is a relational database?",
              answer: "A database that stores information in related tables."
            },
            {
              question: "Which database type uses document-like records?",
              answer: "A document database."
            }
          ]
        },
        {
          title: "Lesson 3: Database Tables, Rows and Columns",
          explanation: "Relational databases organise information using tables. A table contains rows and columns. Each row represents a record, while each column represents a field or attribute. For example, a students table may contain student_id, name, email and course columns. Each student is represented by a separate row. Good table design uses clear names and suitable data types. This structure helps the database store information consistently and makes records easier to retrieve.",
          keyTerms: {
            "Table": "A structure that stores related records in rows and columns.",
            "Row": "A single record in a table.",
            "Column": "A field that describes one type of information.",
            "Field": "A named attribute in a database record.",
            "Data type": "A description of the kind of value a field can store."
          },
          example: "Students table:\n\nstudent_id | name  | course\n1          | Amina | Nursing\n2          | Musa  | Economics\n3          | Hassan| Computer Engineering",
          activity: "Design a table with five columns for student records. Add three example rows using fictional information.",
          questions: [
            {
              question: "What does a row represent?",
              answer: "A single record."
            },
            {
              question: "What does a column represent?",
              answer: "A field or attribute."
            }
          ]
        },
        {
          title: "Lesson 4: Primary Keys and Foreign Keys",
          explanation: "Keys help databases identify records and connect related tables. A primary key uniquely identifies each record in a table. It should not contain duplicate values, and it should not be missing. A foreign key is a field that refers to a key in another table and helps establish a relationship. For example, a registrations table may contain student_id to identify which student registered for a particular course. These keys help maintain consistency between related records.",
          keyTerms: {
            "Primary key": "A field that uniquely identifies a record in a table.",
            "Foreign key": "A field that refers to a key in another table.",
            "Unique": "Different from every other value in the relevant set.",
            "Relationship": "A connection between records or tables.",
            "Referential integrity": "Rules that help keep relationships between records valid."
          },
          example: "Students table:\nstudent_id (PRIMARY KEY)\nname\nemail\n\nRegistrations table:\nregistration_id (PRIMARY KEY)\nstudent_id (FOREIGN KEY)\ncourse_name",
          activity: "Draw two related tables named Students and Registrations. Identify a suitable primary key and foreign key for each table.",
          questions: [
            {
              question: "What is a primary key?",
              answer: "A field that uniquely identifies each record in a table."
            },
            {
              question: "What is the purpose of a foreign key?",
              answer: "It connects a record to a related record in another table."
            }
          ]
        },
        {
          title: "Lesson 5: Introduction to SQL",
          explanation: "SQL means Structured Query Language. It is widely used to communicate with relational database systems. SQL allows users to create tables, retrieve information, insert records, update existing records and delete records. A query is an instruction sent to a database. SQL commands are commonly grouped into categories such as data definition, data manipulation and data querying. Learning basic SQL helps developers understand how applications work with stored information.",
          keyTerms: {
            "SQL": "Structured Query Language.",
            "Query": "An instruction sent to a database.",
            "SELECT": "A command used to retrieve information.",
            "CREATE": "A command used to create database objects.",
            "INSERT": "A command used to add records.",
            "UPDATE": "A command used to modify existing records."
          },
          example: "SELECT * FROM students;\n\nSELECT name, course\nFROM students;",
          activity: "Write three SELECT queries that retrieve all student records, only student names and only students registered for a chosen course.",
          questions: [
            {
              question: "What does SQL stand for?",
              answer: "Structured Query Language."
            },
            {
              question: "Which command retrieves information?",
              answer: "SELECT."
            }
          ]
        },
        {
          title: "Lesson 6: Creating Tables and Inserting Data",
          explanation: "SQL can create tables and insert new records. The CREATE TABLE statement defines the table name, its columns and their data types. The INSERT INTO statement adds information to a table. Developers should choose suitable data types for each field and define constraints where necessary. For example, a student ID may use an integer, while a student's name may use a text type. Proper table design helps prevent inconsistent or invalid data.",
          keyTerms: {
            "CREATE TABLE": "An SQL statement used to create a table.",
            "INSERT INTO": "An SQL statement used to add records.",
            "Constraint": "A rule that controls which data is accepted.",
            "VARCHAR": "A SQL data type used for variable-length text in many databases.",
            "INTEGER": "A data type used for whole numbers."
          },
          example: "CREATE TABLE students (\n  student_id INTEGER PRIMARY KEY,\n  name VARCHAR(100),\n  course VARCHAR(100)\n);\n\nINSERT INTO students (student_id, name, course)\nVALUES (1, 'Amina', 'Nursing');",
          activity: "Create a table named courses with an ID, course title and faculty column. Write an INSERT statement to add two fictional courses.",
          questions: [
            {
              question: "Which SQL statement creates a table?",
              answer: "CREATE TABLE."
            },
            {
              question: "Which SQL statement adds a new record?",
              answer: "INSERT INTO."
            }
          ]
        },
        {
          title: "Lesson 7: Retrieving, Updating and Deleting Data",
          explanation: "Database users need to retrieve and maintain stored information. SELECT retrieves records. The WHERE clause filters results based on a condition. UPDATE changes existing information, while DELETE removes records. These commands should be used carefully, especially UPDATE and DELETE. A condition should be checked before modifying records, and important databases should have suitable backups. In application development, access permissions should also limit who can change information.",
          keyTerms: {
            "WHERE": "A clause used to filter database records.",
            "UPDATE": "A command used to change existing information.",
            "DELETE": "A command used to remove records.",
            "Filter": "A condition used to select particular records.",
            "Backup": "A separate copy of information kept for recovery."
          },
          example: "SELECT * FROM students\nWHERE course = 'Nursing';\n\nUPDATE students\nSET course = 'Medicine'\nWHERE student_id = 1;\n\nDELETE FROM students\nWHERE student_id = 3;",
          activity: "Write SQL examples that retrieve students from one course and update a fictional student's course. Explain why WHERE is important when updating or deleting records.",
          questions: [
            {
              question: "What does WHERE do?",
              answer: "It filters records according to a condition."
            },
            {
              question: "Why should DELETE be used carefully?",
              answer: "Because it can permanently remove important records."
            }
          ]
        },
        {
          title: "Lesson 8: Database Relationships and Normalisation",
          explanation: "Database relationships describe how records in different tables are connected. A one-to-one relationship connects one record to one other record. A one-to-many relationship connects one record to several records. A many-to-many relationship allows multiple records on both sides to be connected, often through a junction table. Normalisation is the process of organising relational data to reduce unnecessary duplication and improve consistency. Good database design makes information easier to maintain.",
          keyTerms: {
            "One-to-one": "A relationship where one record is associated with one other record.",
            "One-to-many": "A relationship where one record can be associated with many records.",
            "Many-to-many": "A relationship where multiple records can be associated with multiple records.",
            "Junction table": "A table used to represent a many-to-many relationship.",
            "Normalisation": "Organising database tables to reduce duplication and improve consistency."
          },
          example: "One-to-many example:\n\nOne student can have many payment records.\n\nStudents table:\nstudent_id | name\n\nPayments table:\npayment_id | student_id | amount",
          activity: "Design a simple relationship diagram for Students, Courses and Registrations. Show how a student can register for multiple courses.",
          questions: [
            {
              question: "What is a one-to-many relationship?",
              answer: "One record can be associated with multiple records in another table."
            },
            {
              question: "What is normalisation?",
              answer: "Organising database tables to reduce unnecessary duplication and improve consistency."
            }
          ]
        },
        {
          title: "Lesson 9: Database Security and Backup",
          explanation: "Database security protects stored information against unauthorised access, accidental changes and loss. Important practices include using strong authentication, assigning appropriate permissions, encrypting sensitive information, updating software and monitoring access. A backup is a separate copy of data that can help restore information after accidental deletion or system failure. Organisations should create regular backups and test their recovery process. Developers should avoid placing database passwords or private credentials in publicly accessible source code.",
          keyTerms: {
            "Authentication": "The process of verifying a user's identity.",
            "Authorisation": "The process of deciding what an authenticated user is allowed to do.",
            "Encryption": "Transforming information into a protected form.",
            "Backup": "A separate copy of information kept for recovery.",
            "Recovery": "Restoring information or services after a problem."
          },
          example: "Basic database protection:\n1. Give users only the permissions they need.\n2. Use secure authentication.\n3. Keep software updated.\n4. Protect sensitive information.\n5. Create and test regular backups.",
          activity: "Prepare a short database security checklist for a school. Include access permissions, backups, software updates and protection of student information.",
          questions: [
            {
              question: "What is a database backup?",
              answer: "A separate copy of database information kept for recovery."
            },
            {
              question: "What is authorisation?",
              answer: "Deciding what an authenticated user is permitted to do."
            }
          ]
        },
        {
          title: "Lesson 10: Final Project - Student Registration Database",
          explanation: "The final project brings together the main concepts of database design. Students will plan a simple registration database containing Students, Courses and Registrations tables. Each table should have an appropriate primary key. The Registrations table should connect students to courses through foreign keys. Students will write SQL statements to create tables, insert fictional records and retrieve information. The project should also include a short explanation of how the information will be protected and backed up. The aim is to demonstrate basic database planning and SQL skills.",
          keyTerms: {
            "Database design": "Planning the structure of a database before implementation.",
            "Schema": "The organised definition of database structures.",
            "SQL query": "An instruction written in SQL to work with a database.",
            "Data integrity": "Maintaining accurate and consistent information.",
            "Recovery plan": "A plan for restoring data after loss or failure."
          },
          example: "CREATE TABLE courses (\n  course_id INTEGER PRIMARY KEY,\n  course_name VARCHAR(100)\n);\n\nCREATE TABLE students (\n  student_id INTEGER PRIMARY KEY,\n  student_name VARCHAR(100)\n);\n\nCREATE TABLE registrations (\n  registration_id INTEGER PRIMARY KEY,\n  student_id INTEGER,\n  course_id INTEGER,\n  FOREIGN KEY (student_id) REFERENCES students(student_id),\n  FOREIGN KEY (course_id) REFERENCES courses(course_id)\n);",
          activity: "Design and create a student registration database with three tables. Add fictional student and course records, connect them through registrations and write a query to display registration information.",
          questions: [
            {
              question: "Which table connects students and courses in this project?",
              answer: "The Registrations table."
            },
            {
              question: "Why should a database have a backup plan?",
              answer: "To help restore information if it is lost or damaged."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "What is a database?",
          answer: "An organised collection of information."
        },
        {
          question: "What does SQL stand for?",
          answer: "Structured Query Language."
        },
        {
          question: "What is a database table?",
          answer: "A structure that stores records in rows and columns."
        },
        {
          question: "What is a primary key?",
          answer: "A field that uniquely identifies a record."
        },
        {
          question: "What is a foreign key?",
          answer: "A field that refers to a key in another table."
        },
        {
          question: "Which command retrieves data?",
          answer: "SELECT."
        },
        {
          question: "Which command adds records?",
          answer: "INSERT INTO."
        },
        {
          question: "What is the purpose of WHERE?",
          answer: "To filter records using a condition."
        },
        {
          question: "What is database normalisation?",
          answer: "Organising data to reduce unnecessary duplication and improve consistency."
        },
        {
          question: "Why are database backups important?",
          answer: "They help restore information after accidental loss or system failure."
        }
      ],

      summary: "This course introduces database systems and their role in modern applications. Students learn database types, tables, rows, columns, primary keys, foreign keys, SQL, data manipulation, relationships, normalisation, security and backups. The final project involves designing a student registration database using three related tables."
    }
  ],

  "Fisheries": [
    {
      id: "introduction-to-fisheries",
      title: "Introduction to Fisheries",
      faculty: "Fisheries",
      level: "Beginner",
      duration: "6 Lessons",

      objectives: [
        "Understand the meaning and importance of fisheries.",
        "Identify major fisheries resources.",
        "Understand capture fisheries and aquaculture.",
        "Identify different fishing environments.",
        "Understand the economic and social importance of fisheries.",
        "Learn the principles of sustainable fisheries management."
      ],

      lessons: [
        {
          title: "Lesson 1: Meaning and Introduction to Fisheries",
          explanation: "Fisheries is the field concerned with fish and other aquatic organisms, including their production, harvesting, processing, distribution and management. It covers activities that take place in oceans, rivers, lakes, ponds and fish farms. Fisheries provides food, employment, income and raw materials for different industries. It also involves scientific research and responsible management of aquatic resources. Students of fisheries learn how aquatic environments support fish populations and how people can use these resources responsibly.",
          keyTerms: {
            "Fisheries": "The study and management of fish and other aquatic resources.",
            "Aquatic": "Related to water.",
            "Fishery resources": "Fish and other useful organisms found in aquatic environments.",
            "Harvesting": "Collecting fish or other aquatic products.",
            "Aquaculture": "The farming of aquatic organisms."
          },
          example: "Examples of fisheries activities include fish farming, fish harvesting, fish processing, fish marketing and aquatic research.",
          activity: "Write a short explanation of fisheries and identify five activities that are connected to the fisheries industry.",
          questions: [
            {
              question: "What is fisheries?",
              answer: "It is the field concerned with fish and other aquatic resources, including their production, harvesting and management."
            },
            {
              question: "Mention two activities in fisheries.",
              answer: "Fish farming and fish processing."
            }
          ]
        },
        {
          title: "Lesson 2: Types of Fisheries",
          explanation: "Fisheries can be grouped into different types according to how aquatic resources are obtained. Capture fisheries involve collecting fish from natural water bodies such as rivers, lakes and oceans. Aquaculture involves raising fish and other aquatic organisms under managed conditions. Fisheries can also be classified according to their purpose, including subsistence, commercial and recreational activities. Understanding these categories helps students recognise how different fisheries systems operate and contribute to food production.",
          keyTerms: {
            "Capture fisheries": "Obtaining fish from natural aquatic environments.",
            "Aquaculture": "Raising aquatic organisms under managed conditions.",
            "Subsistence fisheries": "Fishing mainly to provide food for the fisher or household.",
            "Commercial fisheries": "Fishing activities carried out mainly for sale and income.",
            "Recreational fisheries": "Fishing carried out mainly for leisure."
          },
          example: "A person harvesting fish from a natural river is involved in capture fisheries. A farmer raising catfish in a managed pond is involved in aquaculture.",
          activity: "Create a table comparing capture fisheries and aquaculture. Include their meaning, environment and one example each.",
          questions: [
            {
              question: "What is capture fisheries?",
              answer: "It involves obtaining fish from natural water bodies."
            },
            {
              question: "What is aquaculture?",
              answer: "It is the farming of fish and other aquatic organisms under managed conditions."
            }
          ]
        },
        {
          title: "Lesson 3: Aquatic Environments and Fish Habitats",
          explanation: "Fish live in different aquatic environments depending on their biological characteristics and environmental requirements. Freshwater environments include rivers, lakes and ponds, while marine environments include seas and oceans. Brackish water contains a mixture of freshwater and seawater and is commonly found in estuaries and coastal areas. A habitat provides the conditions an organism needs to live, grow and reproduce. Important habitat conditions include temperature, dissolved oxygen, water quality, food availability and suitable shelter.",
          keyTerms: {
            "Freshwater": "Water containing relatively low concentrations of dissolved salts.",
            "Marine water": "Saltwater found in seas and oceans.",
            "Brackish water": "Water containing a mixture of freshwater and seawater.",
            "Habitat": "The natural environment where an organism lives.",
            "Dissolved oxygen": "Oxygen present in water and available to aquatic organisms."
          },
          example: "Examples of aquatic environments include rivers, lakes, ponds, reservoirs, estuaries and oceans.",
          activity: "Identify three aquatic environments in Nigeria and describe the kinds of fish habitats they may support.",
          questions: [
            {
              question: "What is a habitat?",
              answer: "The natural environment where an organism lives."
            },
            {
              question: "What is brackish water?",
              answer: "Water containing a mixture of freshwater and seawater."
            }
          ]
        },
        {
          title: "Lesson 4: Importance of Fisheries to Society",
          explanation: "Fisheries contributes to society in several important ways. Fish provides protein and other nutrients that support human nutrition. The industry creates employment in fish farming, harvesting, transportation, processing, equipment supply and marketing. Fisheries also supports household income, trade and local economic development. In many communities, fish is an important part of traditional food systems. Responsible fisheries development can improve food availability and create economic opportunities while protecting aquatic ecosystems.",
          keyTerms: {
            "Food security": "The condition in which people have reliable access to sufficient and nutritious food.",
            "Employment": "Work that provides people with income.",
            "Nutrition": "The process of obtaining and using nutrients from food.",
            "Value chain": "The connected activities involved in producing and delivering a product.",
            "Economic development": "Improvement in economic opportunities and living conditions."
          },
          example: "A fish farmer may produce catfish, a processor may prepare it for sale, a transporter may deliver it to a market and a retailer may sell it to consumers.",
          activity: "Explain five ways fisheries can support families and communities in Nigeria.",
          questions: [
            {
              question: "Mention two nutritional benefits of fish.",
              answer: "Fish provides protein and important nutrients such as vitamins and minerals."
            },
            {
              question: "How does fisheries create employment?",
              answer: "It creates work in farming, harvesting, processing, transportation and marketing."
            }
          ]
        },
        {
          title: "Lesson 5: Fisheries Resources and Management",
          explanation: "Fisheries resources include fish, aquatic plants, shellfish and other useful organisms found in water environments. These resources are valuable but can be affected by pollution, habitat destruction, excessive harvesting and climate-related changes. Fisheries management involves planning and responsible practices that help maintain aquatic resources. Sustainable management aims to balance present human needs with the ability of aquatic ecosystems to support future generations. It includes habitat protection, responsible harvesting, monitoring and public awareness.",
          keyTerms: {
            "Fisheries resources": "Useful living resources found in aquatic environments.",
            "Overfishing": "Harvesting fish at a level that can reduce populations over time.",
            "Pollution": "The introduction of harmful substances or materials into the environment.",
            "Conservation": "Protection and responsible use of natural resources.",
            "Sustainability": "Using resources in a way that supports their continued availability."
          },
          example: "Responsible fisheries management may include protecting breeding habitats, monitoring fish populations, reducing pollution and following applicable fishing regulations.",
          activity: "List four threats to aquatic resources and suggest one responsible management approach for each.",
          questions: [
            {
              question: "What is overfishing?",
              answer: "Harvesting fish at a level that can reduce fish populations over time."
            },
            {
              question: "What is conservation?",
              answer: "The protection and responsible use of natural resources."
            }
          ]
        },
        {
          title: "Lesson 6: Fisheries Development and Career Opportunities",
          explanation: "The fisheries sector offers opportunities in production, research, business, education and environmental management. People can work as fish farmers, fisheries officers, aquatic researchers, fish processors, quality assurance workers, extension officers and fisheries entrepreneurs. Developing the sector requires scientific knowledge, practical skills, investment, suitable infrastructure and responsible environmental practices. Students should understand that professional fisheries work may require further formal education, relevant training and compliance with applicable regulations.",
          keyTerms: {
            "Fisheries officer": "A professional who works in fisheries development, monitoring or management.",
            "Research": "Systematic investigation to develop knowledge.",
            "Extension services": "Support that helps producers access useful information and practices.",
            "Entrepreneur": "A person who develops and operates a business.",
            "Quality assurance": "Processes used to help ensure products meet required standards."
          },
          example: "Possible fisheries careers include aquaculture production, fish processing, fisheries research, fish marketing and aquatic environmental management.",
          activity: "Choose three fisheries careers and explain the knowledge and skills that may be needed for each.",
          questions: [
            {
              question: "Mention three career opportunities in fisheries.",
              answer: "Fish farming, fisheries research and fish processing."
            },
            {
              question: "Why is fisheries research important?",
              answer: "It helps improve knowledge, production methods and sustainable resource management."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "What is fisheries?",
          answer: "The field concerned with fish and other aquatic resources, including their production and management."
        },
        {
          question: "What is capture fisheries?",
          answer: "Obtaining fish from natural water bodies."
        },
        {
          question: "What is aquaculture?",
          answer: "Raising aquatic organisms under managed conditions."
        },
        {
          question: "Mention two freshwater environments.",
          answer: "Rivers and lakes."
        },
        {
          question: "What is a fish habitat?",
          answer: "The environment where a fish lives."
        },
        {
          question: "Mention two benefits of fisheries.",
          answer: "Food production and employment."
        },
        {
          question: "What is overfishing?",
          answer: "Harvesting fish at a level that can reduce populations over time."
        },
        {
          question: "What is fisheries conservation?",
          answer: "Protecting and responsibly using aquatic resources."
        },
        {
          question: "Mention two threats to aquatic environments.",
          answer: "Pollution and habitat destruction."
        },
        {
          question: "Mention two careers in fisheries.",
          answer: "Fish farming and fisheries research."
        }
      ],

      summary: "This course introduces fisheries and its importance to society. Students learn the meaning and types of fisheries, aquatic environments, fish habitats, nutritional and economic benefits, fisheries resources, conservation and career opportunities. The course establishes a foundation for further study in fish biology, aquaculture, fish nutrition and fish processing."
    
    {
      id: "fish-biology",
      title: "Fish Biology",
      faculty: "Fisheries",
      level: "Beginner",
      duration: "8 Lessons",

      description: "A detailed introduction to fish body structure, organs, biological systems, growth, reproduction and adaptation to aquatic environments.",

      objectives: [
        "Understand the basic characteristics of fish.",
        "Identify the external and internal parts of fish.",
        "Explain how fish breathe and obtain oxygen.",
        "Understand fish digestion and nutrition.",
        "Describe fish circulation and nervous systems.",
        "Understand fish reproduction and life cycles.",
        "Explain fish growth and adaptation to water."
      ],

      lessons: [
        {
          title: "1. Introduction to Fish Biology",
          explanation: "Fish biology is the scientific study of fish, including their body structure, organs, behaviour, reproduction, growth and relationship with aquatic environments. Fish are aquatic vertebrates, meaning they generally have a backbone and live in water. They are important to fisheries because understanding their biology helps people manage fish populations, improve aquaculture and protect aquatic ecosystems.",
          keyTerms: [
            "Biology: The scientific study of living organisms.",
            "Fish: Aquatic vertebrate animals.",
            "Vertebrate: An animal with a backbone.",
            "Aquatic: Related to water."
          ],
          example: "Studying how catfish grow and reproduce is an example of fish biology.",
          activity: "Identify three different fish species and write down where they live.",
          questions: [
            {
              question: "What is fish biology?",
              answer: "The scientific study of fish and their life processes."
            },
            {
              question: "What is a vertebrate?",
              answer: "An animal that has a backbone."
            }
          ]
        },

        {
          title: "2. External Structure of Fish",
          explanation: "The external structure refers to the body parts that can be seen from outside a fish. These include the head, trunk, tail, mouth, eyes, gills, scales and fins. The head contains important sensory organs and the mouth. The trunk contains many internal organs, while the tail helps generate movement. Fins help fish maintain balance, change direction and move through water. Scales protect the body of many fish species.",
          keyTerms: [
            "Head: The front part of the fish.",
            "Trunk: The main middle section of the body.",
            "Tail: The rear section that supports movement.",
            "Fins: Structures used for movement and balance.",
            "Scales: Protective coverings found on many fish."
          ],
          example: "The caudal fin, commonly called the tail fin, helps a fish move forward.",
          activity: "Draw a simple fish and label its head, trunk, tail, fins, eyes and mouth.",
          questions: [
            {
              question: "What are fins used for?",
              answer: "Movement, balance and changing direction."
            },
            {
              question: "What is the function of scales?",
              answer: "They help protect the body of many fish."
            }
          ]
        },

        {
          title: "3. Internal Structure and Organs",
          explanation: "Fish have internal organs that perform different functions. The heart helps circulate blood, the liver supports metabolism, the stomach and intestines help digest food, and the kidneys help regulate water and waste. The swim bladder is present in many bony fish and helps control buoyancy. Different fish species may have different body structures depending on their habitat and way of life.",
          keyTerms: [
            "Organ: A body structure that performs a particular function.",
            "Heart: An organ that pumps blood.",
            "Liver: An organ involved in metabolism.",
            "Kidney: An organ involved in waste and water regulation.",
            "Swim bladder: An air-filled organ that helps many bony fish control buoyancy."
          ],
          example: "The heart of a fish supports blood circulation throughout its body.",
          activity: "Create a table containing five fish organs and their functions.",
          questions: [
            {
              question: "What is the function of the heart?",
              answer: "It pumps blood around the body."
            },
            {
              question: "What does the swim bladder help many bony fish control?",
              answer: "Buoyancy."
            }
          ]
        },

        {
          title: "4. Respiration in Fish",
          explanation: "Respiration is the process through which living organisms obtain oxygen for cellular activities and release carbon dioxide. Most fish use gills to obtain dissolved oxygen from water. Water passes over the gill surfaces, where oxygen moves into the blood and carbon dioxide moves out. Different fish species have different respiratory adaptations. Water quality and dissolved oxygen levels are important factors affecting fish health.",
          keyTerms: [
            "Respiration: The process of obtaining oxygen for cellular activities.",
            "Gills: Organs used by most fish for gas exchange.",
            "Oxygen: A gas required for normal cellular activities.",
            "Dissolved oxygen: Oxygen present in water.",
            "Gas exchange: Movement of oxygen and carbon dioxide."
          ],
          example: "Low dissolved oxygen in a fish pond can negatively affect fish health.",
          activity: "Explain why monitoring dissolved oxygen is important in fish farming.",
          questions: [
            {
              question: "Which organ do most fish use for respiration?",
              answer: "Gills."
            },
            {
              question: "Why is dissolved oxygen important?",
              answer: "Fish need it for normal respiration and survival."
            }
          ]
        },

        {
          title: "5. Fish Digestive System",
          explanation: "The digestive system breaks down food into nutrients that the body can absorb and use. In many fish, food enters through the mouth and passes through the oesophagus into the stomach or intestine, depending on the species. Digestive enzymes help break down food. Nutrients are absorbed mainly through the intestine and transported to body tissues. The digestive system differs among herbivorous, carnivorous and omnivorous fish.",
          keyTerms: [
            "Digestion: The breakdown of food into absorbable substances.",
            "Oesophagus: A passage connecting the mouth to the digestive tract.",
            "Stomach: An organ that helps digest food in many fish.",
            "Intestine: A part of the digestive tract where nutrients are absorbed.",
            "Enzyme: A substance that helps speed up biological reactions."
          ],
          example: "A fish that eats insects and small aquatic animals is generally classified as carnivorous.",
          activity: "Compare the feeding habits of herbivorous, carnivorous and omnivorous fish.",
          questions: [
            {
              question: "What is digestion?",
              answer: "The breakdown of food into substances the body can absorb."
            },
            {
              question: "Where are many nutrients absorbed?",
              answer: "In the intestine."
            }
          ]
        },

        {
          title: "6. Fish Circulatory and Nervous Systems",
          explanation: "The circulatory system transports blood, oxygen, nutrients and waste materials around the fish's body. Most fish have a closed circulatory system, meaning blood moves through blood vessels. The nervous system receives information and coordinates responses. The brain, spinal cord and nerves help fish respond to their environment. Sensory organs allow fish to detect light, movement, chemicals and vibrations in water.",
          keyTerms: [
            "Circulatory system: The system responsible for blood transport.",
            "Blood vessel: A tube through which blood flows.",
            "Nervous system: The system that coordinates body activities.",
            "Brain: An organ that processes information.",
            "Sensory organ: A structure that detects information from the environment."
          ],
          example: "A fish may respond to movement in water through its sensory system.",
          activity: "Write two functions of the circulatory system and two functions of the nervous system.",
          questions: [
            {
              question: "What does the circulatory system transport?",
              answer: "Blood, oxygen, nutrients and waste materials."
            },
            {
              question: "What is the main role of the nervous system?",
              answer: "It receives information and coordinates responses."
            }
          ]
        },

        {
          title: "7. Fish Reproduction and Life Cycle",
          explanation: "Fish reproduce in different ways depending on their species. Many fish reproduce by laying eggs, a process called oviparity. Fertilisation may take place externally, as in many common fish species, or internally in some species. A fish life cycle may include egg, larval, juvenile and adult stages. Reproductive behaviour and the environment influence successful breeding and the survival of young fish.",
          keyTerms: [
            "Reproduction: The process through which organisms produce offspring.",
            "Oviparity: Reproduction through laying eggs.",
            "Fertilisation: The joining of male and female reproductive cells.",
            "Larva: An early developmental stage in some fish.",
            "Juvenile: A young fish that has not reached adulthood."
          ],
          example: "Many tilapia species care for their young in ways that differ from many other fish species.",
          activity: "Draw a simple fish life-cycle diagram and label its stages.",
          questions: [
            {
              question: "What is oviparity?",
              answer: "A reproductive process in which animals lay eggs."
            },
            {
              question: "Name two stages in a fish life cycle.",
              answer: "Egg and juvenile; larval and adult are also examples."
            }
          ]
        },

        {
          title: "8. Fish Growth and Adaptation",
          explanation: "Fish growth is influenced by genetics, food availability, water temperature, dissolved oxygen, water quality and other environmental conditions. Adaptation refers to characteristics that help fish survive in their environments. Examples include body shapes suited to swimming, protective coloration and specialised feeding structures. Understanding growth and adaptation helps fish farmers make informed decisions about fish welfare and pond management.",
          keyTerms: [
            "Growth: An increase in body size or mass.",
            "Adaptation: A characteristic that supports survival in an environment.",
            "Habitat: The natural place where an organism lives.",
            "Genetics: The study of inherited characteristics.",
            "Water quality: The condition of water in relation to aquatic life."
          ],
          example: "A streamlined body shape helps many fish move efficiently through water.",
          activity: "List four environmental factors that can influence fish growth.",
          questions: [
            {
              question: "What is adaptation?",
              answer: "A characteristic that helps an organism survive in its environment."
            },
            {
              question: "Mention two factors that affect fish growth.",
              answer: "Food availability and water quality."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "What is fish biology?",
          answer: "The scientific study of fish and their life processes."
        },
        {
          question: "Name three external parts of a fish.",
          answer: "Head, trunk and tail."
        },
        {
          question: "What is the function of fins?",
          answer: "Movement, balance and changing direction."
        },
        {
          question: "Which organ pumps blood?",
          answer: "The heart."
        },
        {
          question: "What is the function of gills?",
          answer: "They help most fish obtain oxygen from water."
        },
        {
          question: "What is digestion?",
          answer: "The breakdown of food into absorbable substances."
        },
        {
          question: "What does the nervous system do?",
          answer: "It receives information and coordinates responses."
        },
        {
          question: "What is oviparity?",
          answer: "Reproduction by laying eggs."
        },
        {
          question: "What is a habitat?",
          answer: "The natural place where an organism lives."
        },
        {
          question: "Mention three factors affecting fish growth.",
          answer: "Food availability, water quality and temperature."
        }
      ],

      summary: "Fish biology explains how fish are structured, how their organs function, how they breathe, digest food, reproduce and grow. This knowledge provides a scientific foundation for fisheries management, aquaculture and fish conservation."
    },

    {
      id: "aquaculture",
      title: "Aquaculture",
      faculty: "Fisheries",
      level: "Beginner",
      duration: "8 Lessons",

      description: "A comprehensive introduction to fish farming, aquaculture systems, pond preparation, water quality, feeding, fish health and farm management.",

      objectives: [
        "Understand the meaning and importance of aquaculture.",
        "Identify different aquaculture systems.",
        "Understand fish pond design and preparation.",
        "Explain the importance of water quality.",
        "Understand fish feeding and nutrition.",
        "Identify common fish health challenges.",
        "Understand basic fish farm management.",
        "Explain the economic and environmental importance of aquaculture."
      ],

      lessons: [
        {
          title: "1. Introduction to Aquaculture",
          explanation: "Aquaculture is the farming of aquatic organisms such as fish, prawns, oysters and aquatic plants under controlled or managed conditions. Fish farming is one of the most common forms of aquaculture. It helps provide food, employment and income. In Nigeria, species such as catfish and tilapia are commonly farmed. Successful aquaculture requires planning, suitable facilities, good water quality and responsible management.",
          keyTerms: [
            "Aquaculture: Farming of aquatic organisms.",
            "Fish farming: Raising fish for food or commercial purposes.",
            "Aquatic organism: A living organism associated with water.",
            "Production: The process of producing goods or food."
          ],
          example: "Raising catfish in a managed pond for sale is an example of aquaculture.",
          activity: "Write five benefits of aquaculture to communities in Nigeria.",
          questions: [
            {
              question: "What is aquaculture?",
              answer: "The farming of aquatic organisms under managed conditions."
            },
            {
              question: "Name two commonly farmed fish in Nigeria.",
              answer: "Catfish and tilapia."
            }
          ]
        },

        {
          title: "2. Types of Aquaculture Systems",
          explanation: "Aquaculture systems are the different facilities and methods used to raise aquatic organisms. Common systems include earthen ponds, concrete ponds, plastic or tarpaulin tanks, cages and recirculating aquaculture systems. Each system has advantages and limitations. The choice depends on available land, water supply, investment, fish species, management skills and production goals.",
          keyTerms: [
            "Earthen pond: A pond constructed mainly from soil.",
            "Concrete pond: A fish-rearing facility built with concrete.",
            "Cage culture: Raising fish inside enclosed structures placed in natural water.",
            "Tank culture: Raising fish in constructed tanks.",
            "RAS: Recirculating Aquaculture System, which treats and reuses water."
          ],
          example: "A farmer may choose a tarpaulin tank where land space is limited.",
          activity: "Draw and label three aquaculture systems.",
          questions: [
            {
              question: "What is cage culture?",
              answer: "Raising fish inside enclosed structures placed in natural water."
            },
            {
              question: "What does RAS mean?",
              answer: "Recirculating Aquaculture System."
            }
          ]
        },

        {
          title: "3. Fish Pond Design and Preparation",
          explanation: "Fish pond design involves planning the size, shape, location and facilities of a pond before fish are introduced. Important considerations include access to clean water, drainage, soil suitability, protection from flooding and accessibility. Pond preparation may involve cleaning, repairing damaged structures and checking water conditions. Good preparation reduces management problems and supports fish welfare.",
          keyTerms: [
            "Pond: A body of water used for fish production.",
            "Drainage: The removal of excess water.",
            "Soil suitability: How appropriate soil is for pond construction.",
            "Flooding: Overflow of water onto normally dry land.",
            "Pond preparation: Activities carried out before stocking fish."
          ],
          example: "A fish farmer should consider drainage and access to reliable water before selecting a pond location.",
          activity: "Prepare a simple checklist of five things to consider when choosing a pond location.",
          questions: [
            {
              question: "Why is drainage important in pond design?",
              answer: "It helps manage excess water and supports pond maintenance."
            },
            {
              question: "Mention two factors to consider when choosing a pond location.",
              answer: "Reliable water supply and suitable soil."
            }
          ]
        },

        {
          title: "4. Water Quality Management",
          explanation: "Water quality is one of the most important factors in aquaculture. Fish depend on water for respiration and many other life processes. Important water quality parameters include temperature, dissolved oxygen, pH, ammonia and water clarity. Poor water conditions can cause stress, reduce feeding and affect growth. Farmers should monitor water conditions regularly and seek qualified technical guidance when problems occur.",
          keyTerms: [
            "Water quality: The condition of water for aquatic organisms.",
            "pH: A measurement of how acidic or alkaline water is.",
            "Ammonia: A nitrogen-containing compound that can be harmful to fish.",
            "Dissolved oxygen: Oxygen present in water.",
            "Temperature: A measure of how hot or cold water is."
          ],
          example: "Regular water testing can help a farmer identify changing conditions before they seriously affect fish.",
          activity: "Write five water quality parameters that should be monitored in fish farming.",
          questions: [
            {
              question: "Why is water quality important?",
              answer: "It supports fish health, feeding, growth and survival."
            },
            {
              question: "Name three water quality parameters.",
              answer: "Temperature, pH and dissolved oxygen."
            }
          ]
        },

        {
          title: "5. Fish Stocking and Feeding Management",
          explanation: "Stocking means introducing fish into a prepared production facility. Farmers should consider the fish species, size, health, available space and carrying capacity of the system. Feeding management involves providing suitable feed in a responsible way. Feed quality, nutritional value, storage and feeding records influence production costs and fish growth. Poor stocking and feeding decisions can reduce productivity and increase waste.",
          keyTerms: [
            "Stocking: Introducing fish into a production facility.",
            "Fingerling: A young fish at a stage suitable for stocking in many farming systems.",
            "Stocking density: The number or biomass of fish in a given area or volume.",
            "Feed: Food provided to farmed fish.",
            "Feed conversion ratio: A measure comparing feed used with weight gained."
          ],
          example: "Keeping records of feed supplied helps a farmer understand feeding costs.",
          activity: "Create a sample daily record sheet for fish feeding.",
          questions: [
            {
              question: "What is fish stocking?",
              answer: "Introducing fish into a prepared production facility."
            },
            {
              question: "Why should farmers keep feeding records?",
              answer: "To monitor feed use, costs and production performance."
            }
          ]
        },

        {
          title: "6. Fish Health and Biosecurity",
          explanation: "Fish health management involves preventing and identifying conditions that may affect farmed fish. Changes in swimming behaviour, feeding activity or appearance may indicate a problem. Biosecurity refers to measures that reduce the introduction and spread of harmful organisms. These measures include keeping facilities clean, monitoring new fish, controlling unnecessary movement between ponds and seeking professional advice when disease is suspected. Farmers should not use medicines or chemicals without appropriate guidance.",
          keyTerms: [
            "Fish health: The physical condition and wellbeing of fish.",
            "Biosecurity: Measures used to reduce disease introduction and spread.",
            "Pathogen: A biological agent that can cause disease.",
            "Quarantine: Separating new or potentially affected organisms for observation.",
            "Prevention: Actions taken to reduce the chance of a problem."
          ],
          example: "Separating newly acquired fish for observation can help reduce the spread of disease.",
          activity: "List five general biosecurity practices for a fish farm.",
          questions: [
            {
              question: "What is biosecurity?",
              answer: "Measures that help prevent the introduction and spread of disease."
            },
            {
              question: "What should a farmer do if fish appear unhealthy?",
              answer: "Observe and record the signs and seek advice from a qualified fisheries or aquatic animal health professional."
            }
          ]
        },

        {
          title: "7. Aquaculture Farm Management and Economics",
          explanation: "Farm management involves organising resources and activities to achieve production goals. These resources include land, water, labour, feed, equipment, money and technical knowledge. Farmers should keep records of purchases, feeding, fish growth, mortality, sales and other expenses. Economic analysis helps determine whether a fish farming business is profitable. Good planning also helps identify risks and improve decision-making.",
          keyTerms: [
            "Farm management: Organising farm resources and activities.",
            "Capital: Money or assets used to establish and operate a business.",
            "Revenue: Income received from sales.",
            "Profit: The amount remaining after expenses are deducted from revenue.",
            "Record keeping: Documenting farm activities and transactions."
          ],
          example: "A farmer who records feed expenses and fish sales can estimate the financial performance of the farm.",
          activity: "Prepare a simple table for recording feed expenses, labour costs and sales.",
          questions: [
            {
              question: "What is revenue?",
              answer: "Income received from sales or business activities."
            },
            {
              question: "How is profit calculated?",
              answer: "Profit equals total revenue minus total expenses."
            }
          ]
        },

        {
          title: "8. Environmental Sustainability in Aquaculture",
          explanation: "Sustainable aquaculture aims to produce aquatic food while protecting the environment and maintaining resources for the future. Poorly managed fish farms can contribute to water pollution, excessive waste and damage to surrounding ecosystems. Responsible practices include managing waste, avoiding unnecessary chemical use, protecting natural water bodies and using resources efficiently. Sustainable aquaculture can support food security, jobs and local economic development.",
          keyTerms: [
            "Sustainability: Using resources responsibly for present and future needs.",
            "Ecosystem: Living organisms interacting with their environment.",
            "Pollution: Harmful changes to the environment.",
            "Waste management: Responsible handling and disposal of waste.",
            "Food security: Reliable access to sufficient and nutritious food."
          ],
          example: "A farm that manages wastewater responsibly helps reduce pollution in nearby water bodies.",
          activity: "Write a short paragraph explaining how fish farmers can protect the environment.",
          questions: [
            {
              question: "What is sustainable aquaculture?",
              answer: "Aquaculture that produces aquatic food while protecting environmental resources."
            },
            {
              question: "Mention two environmental risks of poorly managed fish farms.",
              answer: "Water pollution and excessive waste."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "Define aquaculture.",
          answer: "The farming of aquatic organisms under managed conditions."
        },
        {
          question: "Mention three aquaculture systems.",
          answer: "Earthen ponds, concrete ponds and tank culture."
        },
        {
          question: "Why is pond drainage important?",
          answer: "It helps control excess water and supports maintenance."
        },
        {
          question: "What does pH measure?",
          answer: "How acidic or alkaline water is."
        },
        {
          question: "Define fish stocking.",
          answer: "Introducing fish into a prepared production facility."
        },
        {
          question: "What is stocking density?",
          answer: "The number or biomass of fish in a given area or volume."
        },
        {
          question: "What is biosecurity?",
          answer: "Measures that reduce the introduction and spread of disease."
        },
        {
          question: "Define profit.",
          answer: "Total revenue minus total expenses."
        },
        {
          question: "What is sustainability?",
          answer: "Using resources responsibly for present and future needs."
        },
        {
          question: "Mention two benefits of aquaculture.",
          answer: "Food production and employment opportunities."
        }
      ],

      summary: "Aquaculture is an important part of modern food production. Understanding production systems, pond preparation, water quality, feeding, fish health, farm economics and environmental sustainability helps learners understand how responsible fish farming works."
    },

    {
      id: "fish-nutrition",
      title: "Fish Nutrition",
      faculty: "Fisheries",
      level: "Beginner",
      duration: "8 Lessons",

      description: "An introduction to fish nutritional requirements, nutrients, feed ingredients, digestion, feeding practices and feed management in aquaculture.",

      objectives: [
        "Understand the meaning and importance of fish nutrition.",
        "Identify the major nutrients required by fish.",
        "Understand the functions of proteins, fats and carbohydrates.",
        "Explain the importance of vitamins and minerals.",
        "Identify common natural and manufactured fish feeds.",
        "Understand fish digestion and nutrient absorption.",
        "Explain responsible feeding and feed management.",
        "Understand the relationship between nutrition, growth and fish health."
      ],

      lessons: [
        {
          title: "1. Introduction to Fish Nutrition",
          explanation: "Fish nutrition is the study of how fish obtain and use nutrients from food for energy, growth, tissue repair and normal body functions. Proper nutrition is important in both natural aquatic environments and fish farming. Fish require balanced diets that provide suitable amounts of protein, fats, carbohydrates, vitamins, minerals and water. Nutritional requirements vary according to species, age, size, activity and environmental conditions.",
          keyTerms: [
            "Nutrition: The process of obtaining and using food nutrients.",
            "Nutrient: A substance needed by an organism for normal growth and function.",
            "Balanced diet: Food containing appropriate nutrients.",
            "Growth: An increase in body size or mass."
          ],
          example: "Farmed catfish require suitable feed containing nutrients that support growth and normal body functions.",
          activity: "Write five reasons why nutrition is important in fish farming.",
          questions: [
            {
              question: "What is fish nutrition?",
              answer: "The study of how fish obtain and use nutrients from food."
            },
            {
              question: "Mention three functions of nutrients.",
              answer: "Energy production, growth and tissue repair."
            }
          ]
        },

        {
          title: "2. Proteins and Amino Acids",
          explanation: "Protein is an essential nutrient used for building and repairing body tissues. It is made up of smaller units called amino acids. Fish require different amino acids, some of which must be obtained through their diet. Protein requirements vary among fish species and at different growth stages. Suitable protein sources in fish feed may include fishmeal, soybean products and other properly processed ingredients.",
          keyTerms: [
            "Protein: A nutrient needed for tissue building and repair.",
            "Amino acid: A basic unit that makes up proteins.",
            "Essential amino acid: An amino acid that must be supplied through the diet.",
            "Fishmeal: A protein-rich ingredient made from processed fish."
          ],
          example: "Soybean meal can be used as a protein ingredient in some formulated fish feeds.",
          activity: "Explain why protein is important for growing fish.",
          questions: [
            {
              question: "What are proteins made of?",
              answer: "Amino acids."
            },
            {
              question: "Mention one function of protein.",
              answer: "Building and repairing body tissues."
            }
          ]
        },

        {
          title: "3. Fats and Carbohydrates",
          explanation: "Fats and carbohydrates are important sources of energy. Fats also supply essential fatty acids and help the body absorb fat-soluble vitamins. Carbohydrates include substances such as starches and sugars. Fish species differ in how efficiently they use carbohydrates, and their nutritional requirements vary. A suitable feed formulation balances energy and other nutrients so that the diet supports normal growth and health.",
          keyTerms: [
            "Fat: A nutrient that supplies energy and essential fatty acids.",
            "Fatty acid: A component of many fats.",
            "Carbohydrate: An energy-containing nutrient such as starch.",
            "Starch: A carbohydrate found in many plant ingredients.",
            "Energy: The capacity to perform biological activities."
          ],
          example: "Some plant-based ingredients supply starch that can contribute energy to formulated fish feed.",
          activity: "Create a table comparing the functions of fats and carbohydrates.",
          questions: [
            {
              question: "What is one major function of fats?",
              answer: "They provide energy and essential fatty acids."
            },
            {
              question: "Give one example of a carbohydrate.",
              answer: "Starch."
            }
          ]
        },

        {
          title: "4. Vitamins and Minerals",
          explanation: "Vitamins and minerals are required in relatively small amounts but perform important biological functions. Vitamins support processes such as metabolism, normal growth and immune function. Minerals contribute to bone development, tissue function and other body processes. Nutritional deficiencies may affect fish health and development. The type and quantity required depend on the species and the composition of the diet.",
          keyTerms: [
            "Vitamin: An organic nutrient required for normal body functions.",
            "Mineral: An inorganic nutrient required by the body.",
            "Calcium: A mineral important for skeletal development.",
            "Phosphorus: A mineral involved in bone development and energy-related processes.",
            "Deficiency: A condition caused by insufficient supply of a nutrient."
          ],
          example: "Calcium and phosphorus are important minerals for normal skeletal development.",
          activity: "List four vitamins or minerals and describe one function of each.",
          questions: [
            {
              question: "Why are vitamins important?",
              answer: "They support normal metabolism, growth and body functions."
            },
            {
              question: "Name two minerals important in fish nutrition.",
              answer: "Calcium and phosphorus."
            }
          ]
        },

        {
          title: "5. Natural and Manufactured Fish Feed",
          explanation: "Fish obtain food from natural sources such as plankton, algae, insects, small aquatic animals and plant materials. In aquaculture, manufactured feeds are often used to provide more controlled nutrition. Manufactured feeds may be produced as pellets, crumbles or other forms. Feed quality depends on its ingredients, nutrient composition, processing, storage and suitability for the fish species being raised.",
          keyTerms: [
            "Natural feed: Food organisms available naturally in aquatic environments.",
            "Manufactured feed: Feed prepared through a production process.",
            "Pellet: A small compressed unit of formulated feed.",
            "Plankton: Small organisms that drift in aquatic environments.",
            "Feed quality: The nutritional and physical condition of feed."
          ],
          example: "Commercial floating pellets are commonly used in some catfish farming systems.",
          activity: "Compare natural fish food with manufactured fish feed.",
          questions: [
            {
              question: "What is natural fish feed?",
              answer: "Food organisms that occur naturally in aquatic environments."
            },
            {
              question: "What is a pellet?",
              answer: "A small compressed unit of formulated feed."
            }
          ]
        },

        {
          title: "6. Fish Digestion and Nutrient Absorption",
          explanation: "Fish digestion involves breaking down food into smaller substances that can be absorbed and used by the body. Food passes through parts of the digestive tract, which vary among fish species. Digestive enzymes help break down proteins, fats and carbohydrates. Nutrients are absorbed mainly through the digestive tract and transported to different tissues. Digestive structure and function are influenced by the feeding habits of each species.",
          keyTerms: [
            "Digestion: The breakdown of food into absorbable substances.",
            "Digestive tract: The organs through which food passes.",
            "Enzyme: A substance that speeds up biological reactions.",
            "Absorption: Movement of digested nutrients into the body.",
            "Metabolism: Chemical processes that maintain life."
          ],
          example: "After digestion, amino acids from proteins can be absorbed and used to build body tissues.",
          activity: "Explain the difference between digestion and absorption.",
          questions: [
            {
              question: "What is digestion?",
              answer: "The breakdown of food into smaller absorbable substances."
            },
            {
              question: "What is absorption?",
              answer: "The movement of digested nutrients into the body."
            }
          ]
        },

        {
          title: "7. Feeding Practices and Feed Management",
          explanation: "Feed management involves choosing suitable feed, storing it properly, observing feeding behaviour and keeping accurate records. Feed should be appropriate for the species and growth stage. Poor storage can reduce feed quality through moisture, heat, contamination or spoilage. Excessive feeding can increase waste and affect water quality, while inadequate nutrition can limit growth. Feeding decisions should be based on reliable guidance and regular observation.",
          keyTerms: [
            "Feed management: Planning and monitoring how feed is handled and supplied.",
            "Feed storage: Keeping feed under suitable conditions.",
            "Spoilage: Deterioration that makes feed unsuitable.",
            "Feed waste: Feed that is supplied but not consumed.",
            "Feeding record: A document showing feed supplied and related observations."
          ],
          example: "Keeping daily feeding records helps farmers monitor feed use and identify changes in fish appetite.",
          activity: "Design a simple weekly feed management record.",
          questions: [
            {
              question: "Why should fish feed be stored properly?",
              answer: "To protect its quality and reduce spoilage or contamination."
            },
            {
              question: "What can excessive feeding cause?",
              answer: "Feed waste and deterioration of water quality."
            }
          ]
        },

        {
          title: "8. Nutrition, Growth and Fish Health",
          explanation: "Fish nutrition is closely connected to growth, health and productivity. A balanced diet supports tissue development, normal metabolism and immune function. Nutritional imbalance may contribute to poor growth, reduced resistance to disease and abnormal development. However, fish health is also influenced by genetics, water quality, stocking conditions and disease prevention. Good nutrition should therefore be part of a complete fish health and farm management programme.",
          keyTerms: [
            "Nutritional balance: Appropriate supply of required nutrients.",
            "Immune system: The body's defence system.",
            "Productivity: The amount of useful output produced.",
            "Nutritional deficiency: Insufficient supply of a required nutrient.",
            "Fish health: The physical condition and wellbeing of fish."
          ],
          example: "Fish receiving suitable feed and living in good water conditions generally have better opportunities for normal growth.",
          activity: "Write a short explanation of how nutrition and water quality work together to support fish health.",
          questions: [
            {
              question: "How does balanced nutrition support fish?",
              answer: "It supports growth, tissue development and normal body functions."
            },
            {
              question: "Mention two factors other than nutrition that affect fish health.",
              answer: "Water quality and disease prevention."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "Define fish nutrition.",
          answer: "The study of how fish obtain and use nutrients from food."
        },
        {
          question: "What are proteins made of?",
          answer: "Amino acids."
        },
        {
          question: "Mention two functions of fats.",
          answer: "Providing energy and supplying essential fatty acids."
        },
        {
          question: "Give one example of a carbohydrate.",
          answer: "Starch."
        },
        {
          question: "Name two important minerals in fish nutrition.",
          answer: "Calcium and phosphorus."
        },
        {
          question: "What is natural fish feed?",
          answer: "Food organisms that occur naturally in aquatic environments."
        },
        {
          question: "What is the function of digestive enzymes?",
          answer: "They help break down food."
        },
        {
          question: "Why is proper feed storage important?",
          answer: "It protects feed quality and reduces spoilage."
        },
        {
          question: "What can excessive feeding cause?",
          answer: "Feed waste and poor water quality."
        },
        {
          question: "Mention two factors that affect fish health.",
          answer: "Nutrition and water quality."
        }
      ],

      summary: "Fish nutrition explains how fish obtain and use nutrients for energy, growth, tissue repair and health. Understanding proteins, fats, carbohydrates, vitamins, minerals, digestion and feed management is essential for responsible aquaculture."
    },

    {
      id: "fish-processing",
      title: "Fish Processing",
      faculty: "Fisheries",
      level: "Beginner",
      duration: "8 Lessons",

      description: "An introduction to fish handling, processing, preservation, packaging, storage, hygiene, quality control and marketing.",

      objectives: [
        "Understand the meaning and importance of fish processing.",
        "Identify common methods of fish preservation.",
        "Understand basic fish handling and hygiene.",
        "Explain the principles of fish smoking and drying.",
        "Understand freezing and refrigeration.",
        "Identify fish packaging and storage methods.",
        "Understand fish quality control and food safety.",
        "Explain the economic importance of fish processing."
      ],

      lessons: [
        {
          title: "1. Introduction to Fish Processing",
          explanation: "Fish processing refers to activities carried out after fish are harvested to prepare them for consumption, storage, transportation or sale. Fresh fish can deteriorate quickly because of natural biological and chemical processes. Processing helps improve usability, reduce losses, increase shelf life and create products with different forms and market values. Common processing activities include cleaning, filleting, smoking, drying, freezing and packaging.",
          keyTerms: [
            "Fish processing: Preparing fish for consumption, storage or sale.",
            "Harvesting: Collecting fish from a production system.",
            "Shelf life: The period food remains suitable under specified storage conditions.",
            "Value addition: Improving a product to increase its usefulness or market value."
          ],
          example: "Turning fresh catfish into properly smoked fish is an example of fish processing.",
          activity: "List five fish products commonly sold in Nigerian markets.",
          questions: [
            {
              question: "What is fish processing?",
              answer: "Preparing fish for consumption, storage, transportation or sale."
            },
            {
              question: "Mention two benefits of fish processing.",
              answer: "It reduces losses and increases product shelf life."
            }
          ]
        },

        {
          title: "2. Fish Handling and Hygiene",
          explanation: "Fish handling involves the activities used to move, receive, sort and prepare fish after harvesting. Good hygiene is essential because contamination can occur through dirty equipment, unsafe water, poor handling surfaces and unclean hands. Food handlers should maintain personal cleanliness, use clean equipment and prevent contact between raw fish and contaminated materials. Proper handling protects consumers and helps maintain product quality.",
          keyTerms: [
            "Hygiene: Practices that maintain cleanliness and protect health.",
            "Contamination: The introduction of unwanted harmful substances or organisms.",
            "Food handler: A person involved in handling food.",
            "Sanitation: Maintaining clean and hygienic conditions.",
            "Cross-contamination: Transfer of contaminants from one surface or food to another."
          ],
          example: "Using clean food-grade containers helps reduce contamination during fish transportation.",
          activity: "Prepare a checklist of ten hygiene practices for a small fish processing business.",
          questions: [
            {
              question: "Why is hygiene important in fish processing?",
              answer: "It helps prevent contamination and protect consumers."
            },
            {
              question: "What is cross-contamination?",
              answer: "The transfer of contaminants from one surface or food to another."
            }
          ]
        },

        {
          title: "3. Fish Cleaning and Preparation",
          explanation: "Fish preparation includes activities that make fish suitable for further processing or cooking. Depending on the product, preparation may involve sorting, washing with safe water, removing unwanted parts, portioning and filleting. These activities require clean equipment and suitable working surfaces. Different fish species and market requirements influence the type of preparation used.",
          keyTerms: [
            "Sorting: Separating fish according to selected characteristics.",
            "Filleting: Removing suitable portions of flesh from a fish.",
            "Portioning: Dividing a product into smaller serving or sale units.",
            "Food-grade equipment: Equipment suitable for contact with food."
          ],
          example: "A fish seller may separate fish according to species and size before packaging.",
          activity: "Draw a flowchart showing the general stages between receiving fresh fish and packaging a prepared fish product.",
          questions: [
            {
              question: "What is filleting?",
              answer: "Removing suitable portions of flesh from a fish."
            },
            {
              question: "Why is sorting useful?",
              answer: "It separates products according to species, size or quality."
            }
          ]
        },

        {
          title: "4. Fish Smoking and Drying",
          explanation: "Smoking and drying are traditional preservation methods used in many communities. Drying reduces moisture in fish, while smoking exposes fish to smoke and heat under controlled processing conditions. These methods can help slow spoilage when carried out hygienically and with appropriate food safety controls. Final product quality depends on the condition of the raw fish, processing environment, equipment, moisture control and storage.",
          keyTerms: [
            "Smoking: A processing method involving exposure to smoke.",
            "Drying: Removing moisture from a product.",
            "Moisture: Water present in a food product.",
            "Preservation: Methods used to slow food deterioration.",
            "Spoilage: Deterioration that makes food unsuitable."
          ],
          example: "Smoked fish is a common processed food product sold in many Nigerian markets.",
          activity: "Compare smoking and drying by explaining their basic principles and benefits.",
          questions: [
            {
              question: "What happens during drying?",
              answer: "Moisture is removed from the product."
            },
            {
              question: "Why are smoking and drying used?",
              answer: "They help slow spoilage and extend product shelf life when properly carried out."
            }
          ]
        },

        {
          title: "5. Refrigeration and Freezing",
          explanation: "Refrigeration and freezing are temperature-based preservation methods. Refrigeration keeps fish chilled to slow the growth of many microorganisms and reduce deterioration. Freezing stores fish at much lower temperatures, allowing longer storage when the cold chain is maintained. These methods require suitable equipment, monitoring and hygienic handling. Temperature control is important throughout transportation and storage.",
          keyTerms: [
            "Refrigeration: Keeping food chilled.",
            "Freezing: Preserving food at freezing temperatures.",
            "Cold chain: Maintaining suitable low temperatures throughout handling and distribution.",
            "Microorganism: A microscopic living organism.",
            "Temperature monitoring: Checking and recording temperature conditions."
          ],
          example: "A fish distributor may use a refrigerated vehicle to transport chilled fish.",
          activity: "Explain why maintaining the cold chain is important when transporting fish.",
          questions: [
            {
              question: "What is refrigeration?",
              answer: "Keeping food chilled to slow deterioration."
            },
            {
              question: "What is the cold chain?",
              answer: "Maintaining suitable low temperatures throughout storage and distribution."
            }
          ]
        },

        {
          title: "6. Fish Packaging and Storage",
          explanation: "Packaging protects processed fish from physical damage, contamination and unsuitable environmental conditions. Appropriate packaging depends on the product, storage method and intended market. Food packaging should be clean, suitable for food contact and properly labelled where required. Storage conditions should match the preservation method. Good storage management helps maintain product quality and reduce losses.",
          keyTerms: [
            "Packaging: Materials used to protect and contain a product.",
            "Labelling: Providing product information on its package.",
            "Storage: Keeping products under suitable conditions.",
            "Food-grade material: Material suitable for contact with food.",
            "Product quality: The characteristics that determine product suitability."
          ],
          example: "Properly labelled frozen fish packages can show product identity and storage instructions.",
          activity: "Design a sample label for a packaged smoked fish product.",
          questions: [
            {
              question: "What is the purpose of packaging?",
              answer: "To protect and contain a product."
            },
            {
              question: "Why is labelling important?",
              answer: "It provides useful information about the product."
            }
          ]
        },

        {
          title: "7. Fish Quality Control and Food Safety",
          explanation: "Quality control involves checking whether fish products meet established quality and safety requirements. Important considerations include freshness, cleanliness, packaging condition, storage history and signs of deterioration. Food safety systems help identify and control possible hazards during processing. Businesses should follow applicable food safety regulations and seek guidance from relevant authorities. Unsafe products should not be sold or consumed.",
          keyTerms: [
            "Quality control: Checking whether products meet required standards.",
            "Food safety: Practices that protect consumers from food-related hazards.",
            "Hazard: Something that may cause harm.",
            "Freshness: The condition of a product in relation to its quality and deterioration.",
            "Inspection: Careful examination of a product or process."
          ],
          example: "A processor who checks storage records and packaging condition is carrying out quality control.",
          activity: "List five checks that can help a business maintain fish product quality.",
          questions: [
            {
              question: "What is quality control?",
              answer: "Checking whether products meet required quality standards."
            },
            {
              question: "What is food safety?",
              answer: "Practices that protect consumers from food-related hazards."
            }
          ]
        },

        {
          title: "8. Fish Processing Business and Marketing",
          explanation: "Fish processing can create business opportunities for individuals and communities. Processed products may include smoked fish, dried fish, frozen fish and packaged fish portions. Business owners need to understand customer demand, production costs, packaging, transportation, pricing and marketing. Accurate financial records help determine profitability. Successful businesses must also maintain hygiene, quality and compliance with applicable regulations.",
          keyTerms: [
            "Marketing: Activities involved in promoting and selling products.",
            "Customer: A person or organisation that purchases goods or services.",
            "Production cost: Expenses involved in producing a product.",
            "Profit: Revenue remaining after expenses are deducted.",
            "Market research: Collecting information about customers and market conditions."
          ],
          example: "A small business that packages and sells hygienically processed smoked fish is participating in fish value addition.",
          activity: "Prepare a simple business idea for selling processed fish in your community.",
          questions: [
            {
              question: "What is market research?",
              answer: "Collecting information about customers and market conditions."
            },
            {
              question: "How is profit calculated?",
              answer: "Total revenue minus total expenses."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "Define fish processing.",
          answer: "Preparing fish for consumption, storage, transportation or sale."
        },
        {
          question: "Mention three benefits of fish processing.",
          answer: "Reduced losses, longer shelf life and value addition."
        },
        {
          question: "What is cross-contamination?",
          answer: "Transfer of contaminants from one surface or food to another."
        },
        {
          question: "Define filleting.",
          answer: "Removing suitable portions of flesh from a fish."
        },
        {
          question: "What is drying?",
          answer: "Removing moisture from a product."
        },
        {
          question: "What is refrigeration?",
          answer: "Keeping food chilled to slow deterioration."
        },
        {
          question: "Explain the cold chain.",
          answer: "Maintaining suitable low temperatures throughout storage and distribution."
        },
        {
          question: "Why is packaging important?",
          answer: "It protects products from damage and contamination."
        },
        {
          question: "What is quality control?",
          answer: "Checking whether products meet required standards."
        },
        {
          question: "Mention two business opportunities in fish processing.",
          answer: "Smoked fish production and packaged frozen fish sales."
        }
      ],

      summary: "Fish processing helps transform harvested fish into products suitable for consumption, storage and sale. Good handling, hygiene, preservation, packaging, storage and quality control are essential for protecting consumers and creating profitable fisheries businesses."
    }

  "Agriculture": [
    {
      id: "introduction-to-agriculture",
      title: "Introduction to Agriculture",
      faculty: "Agriculture",
      level: "Beginner",
      duration: "6 Lessons",

      description: "An introduction to agriculture, its history, branches, importance, resources, farming systems and contribution to economic development.",

      objectives: [
        "Understand the meaning and scope of agriculture.",
        "Explain the importance of agriculture to society.",
        "Identify the major branches of agriculture.",
        "Understand agricultural resources and inputs.",
        "Identify different farming systems.",
        "Understand the contribution of agriculture to economic development."
      ],

      lessons: [
        {
          title: "1. Meaning and Scope of Agriculture",
          explanation: "Agriculture is the science, art and business of cultivating crops and raising animals for food, raw materials and other useful products. It includes crop production, livestock farming, fisheries, forestry and other related activities. Agriculture is one of the oldest human activities and remains important in modern society. It involves scientific knowledge, practical skills, technology, planning and the responsible use of natural resources.",
          keyTerms: [
            "Agriculture: The cultivation of crops and raising of animals.",
            "Crop production: Growing plants for useful products.",
            "Livestock: Domesticated animals raised for food or other purposes.",
            "Cultivation: Preparing land and growing plants.",
            "Agribusiness: Business activities connected with agriculture."
          ],
          example: "Growing maize, raising goats and producing eggs are agricultural activities.",
          activity: "Write five agricultural activities carried out in your community.",
          questions: [
            {
              question: "What is agriculture?",
              answer: "The science, art and business of cultivating crops and raising animals."
            },
            {
              question: "What is livestock?",
              answer: "Domesticated animals raised for food or other useful purposes."
            }
          ]
        },

        {
          title: "2. Importance of Agriculture",
          explanation: "Agriculture provides food, employment, raw materials and income. It supplies industries with materials such as cotton, hides, timber and agricultural oils. It also supports transportation, storage, processing and marketing businesses. In Nigeria, agriculture contributes to rural development, food security and economic activity. A productive agricultural sector can help reduce poverty and improve livelihoods.",
          keyTerms: [
            "Food security: Reliable access to sufficient and nutritious food.",
            "Employment: Work opportunities for people.",
            "Raw materials: Basic materials used to manufacture products.",
            "Rural development: Improvement of living and economic conditions in rural communities.",
            "Livelihood: The means through which people earn a living."
          ],
          example: "A rice farmer supplies food to consumers and raw materials to rice processing businesses.",
          activity: "Explain five ways agriculture contributes to the Nigerian economy.",
          questions: [
            {
              question: "Mention two major benefits of agriculture.",
              answer: "Food production and employment."
            },
            {
              question: "What is food security?",
              answer: "Reliable access to sufficient and nutritious food."
            }
          ]
        },

        {
          title: "3. Major Branches of Agriculture",
          explanation: "Agriculture has several branches, each focusing on a different area of production and resource management. Crop science studies the cultivation of plants. Animal science focuses on livestock production and management. Soil science studies soil properties and fertility. Agricultural engineering applies engineering principles to farm machinery and infrastructure. Other branches include horticulture, forestry, fisheries, agricultural economics and agricultural extension.",
          keyTerms: [
            "Agronomy: The science of crop production and soil management.",
            "Animal science: The study of livestock production and management.",
            "Soil science: The study of soil.",
            "Horticulture: The cultivation of fruits, vegetables and ornamental plants.",
            "Agricultural engineering: The application of engineering to agriculture.",
            "Agricultural economics: The study of economic decisions in agriculture."
          ],
          example: "A person studying poultry production is working in the field of animal science.",
          activity: "List six branches of agriculture and explain what each one studies.",
          questions: [
            {
              question: "What is horticulture?",
              answer: "The cultivation of fruits, vegetables and ornamental plants."
            },
            {
              question: "What does soil science study?",
              answer: "The properties, formation and management of soil."
            }
          ]
        },

        {
          title: "4. Agricultural Resources and Inputs",
          explanation: "Agricultural production depends on several resources and inputs. Land provides space for crops and livestock. Water supports plant growth and animal needs. Labour refers to human effort used in farming. Capital includes money, buildings, tools and machinery. Other inputs include seeds, fertilisers, animal feed, equipment and technical knowledge. Efficient use of these resources can improve productivity and reduce unnecessary costs.",
          keyTerms: [
            "Land: The natural resource used for agricultural activities.",
            "Labour: Human effort used in production.",
            "Capital: Money and assets used to support production.",
            "Seeds: Plant materials used to grow crops.",
            "Fertiliser: A material added to soil or plants to supply nutrients.",
            "Farm input: A resource used in agricultural production."
          ],
          example: "A farmer uses land, labour, seeds and water to produce maize.",
          activity: "Prepare a table showing five farm resources and their uses.",
          questions: [
            {
              question: "What is labour in agriculture?",
              answer: "Human effort used in farming activities."
            },
            {
              question: "Give three examples of farm inputs.",
              answer: "Seeds, fertilisers and animal feed."
            }
          ]
        },

        {
          title: "5. Types of Farming Systems",
          explanation: "A farming system describes how agricultural activities are organised. Subsistence farming mainly produces food for the farmer's household. Commercial farming focuses on producing goods for sale and profit. Mixed farming combines crop production and livestock rearing. Mechanised farming uses machinery to carry out agricultural operations. Intensive and extensive farming describe different approaches to the use of land and other production resources.",
          keyTerms: [
            "Subsistence farming: Farming mainly for household consumption.",
            "Commercial farming: Farming mainly for sale and profit.",
            "Mixed farming: Combining crop production with livestock rearing.",
            "Mechanisation: Using machines to perform farming activities.",
            "Intensive farming: Producing more output from a given area through higher use of inputs.",
            "Extensive farming: Using relatively larger areas with lower input intensity per unit of land."
          ],
          example: "A farmer who grows maize for family consumption and keeps a few chickens may be practising subsistence farming.",
          activity: "Compare subsistence farming and commercial farming using five points.",
          questions: [
            {
              question: "What is commercial farming?",
              answer: "Farming mainly for selling agricultural products and earning profit."
            },
            {
              question: "What is mixed farming?",
              answer: "Combining crop production and livestock rearing."
            }
          ]
        },

        {
          title: "6. Agriculture and Economic Development",
          explanation: "Agriculture supports economic development by providing food, employment, income, exports and materials for industries. It creates opportunities in farming, processing, transportation, storage, marketing and agricultural technology. Agricultural development can improve rural infrastructure and encourage investment. Sustainable agricultural policies, education, research and access to markets are important for long-term progress.",
          keyTerms: [
            "Economic development: Improvement in the economic and living conditions of a society.",
            "Export: Selling goods to another country.",
            "Investment: Using resources today to support future benefits.",
            "Agricultural value chain: The connected activities involved in producing, processing and marketing agricultural products.",
            "Productivity: The amount of output produced from available resources."
          ],
          example: "A maize value chain can involve farmers, transporters, processors, wholesalers and retailers.",
          activity: "Draw a simple agricultural value chain from production to the final consumer.",
          questions: [
            {
              question: "What is an agricultural value chain?",
              answer: "The connected activities involved in producing, processing and marketing agricultural products."
            },
            {
              question: "Mention two ways agriculture supports economic development.",
              answer: "Employment creation and supply of raw materials to industries."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "Define agriculture.",
          answer: "The science, art and business of cultivating crops and raising animals."
        },
        {
          question: "Mention three agricultural activities.",
          answer: "Crop production, livestock farming and fisheries."
        },
        {
          question: "What is food security?",
          answer: "Reliable access to sufficient and nutritious food."
        },
        {
          question: "What is agronomy?",
          answer: "The science of crop production and soil management."
        },
        {
          question: "Define horticulture.",
          answer: "The cultivation of fruits, vegetables and ornamental plants."
        },
        {
          question: "What is labour in agriculture?",
          answer: "Human effort used in agricultural production."
        },
        {
          question: "Differentiate subsistence and commercial farming.",
          answer: "Subsistence farming mainly serves household needs, while commercial farming mainly produces for sale."
        },
        {
          question: "What is mixed farming?",
          answer: "Combining crop production and livestock rearing."
        },
        {
          question: "What is an agricultural value chain?",
          answer: "The connected activities involved in producing, processing and marketing agricultural products."
        },
        {
          question: "Mention two contributions of agriculture to the economy.",
          answer: "Employment creation and supply of food and industrial raw materials."
        }
      ],

      summary: "Agriculture is a major foundation of human society and economic development. It includes crop production, livestock, fisheries, forestry and related activities. Understanding agricultural resources, farming systems and economic contributions provides a foundation for advanced agricultural studies."
    },

    {
      id: "crop-production",
      title: "Crop Production",
      faculty: "Agriculture",
      level: "Beginner",
      duration: "8 Lessons",

      description: "A detailed introduction to crop production, crop classification, land preparation, seed selection, planting, crop management, harvesting and storage.",

      objectives: [
        "Understand the meaning and importance of crop production.",
        "Identify major groups of crops.",
        "Understand land preparation and seed selection.",
        "Explain planting methods and crop establishment.",
        "Understand soil fertility and crop nutrition.",
        "Identify common crop management practices.",
        "Understand harvesting and post-harvest handling.",
        "Explain sustainable crop production."
      ],

      lessons: [
        {
          title: "1. Introduction to Crop Production",
          explanation: "Crop production is the cultivation of plants for food, animal feed, industrial raw materials and other useful purposes. It is an important branch of agriculture because crops provide food, income and employment. Common crops grown in Nigeria include maize, rice, millet, sorghum, cowpea, groundnut, cassava and yam. Successful crop production requires suitable land, good seeds, water, nutrients, labour and proper management.",
          keyTerms: [
            "Crop: A plant cultivated for useful purposes.",
            "Crop production: The process of growing crops.",
            "Yield: The amount of crop harvested.",
            "Cultivation: Preparing land and growing plants.",
            "Agronomy: The science of crop production and soil management."
          ],
          example: "Growing maize on a farm for food and commercial sale is crop production.",
          activity: "List ten crops commonly cultivated in your community.",
          questions: [
            {
              question: "What is crop production?",
              answer: "The process of cultivating plants for food and other useful purposes."
            },
            {
              question: "Mention three crops grown in Nigeria.",
              answer: "Maize, rice and millet."
            }
          ]
        },

        {
          title: "2. Classification of Crops",
          explanation: "Crops can be classified according to their uses, life cycles and botanical characteristics. Food crops are grown for human consumption. Cash crops are mainly produced for sale. Fibre crops provide materials used in textile production. Oil crops produce useful oils. Cereals such as maize, rice and millet provide grains. Legumes such as cowpea and groundnut are important sources of plant protein. Root and tuber crops include cassava, yam and sweet potato.",
          keyTerms: [
            "Food crop: A crop grown mainly for human consumption.",
            "Cash crop: A crop grown mainly for sale.",
            "Cereal: A grain-producing crop.",
            "Legume: A plant group that includes beans and groundnut.",
            "Root crop: A crop grown mainly for its edible root.",
            "Tuber: An enlarged underground plant structure used for storage."
          ],
          example: "Rice is a cereal, cowpea is a legume, and cassava is a root crop.",
          activity: "Prepare a table classifying ten crops according to their uses.",
          questions: [
            {
              question: "What is a cereal crop?",
              answer: "A grain-producing crop such as maize or rice."
            },
            {
              question: "Give two examples of legumes.",
              answer: "Cowpea and groundnut."
            }
          ]
        },

        {
          title: "3. Land Preparation and Seed Selection",
          explanation: "Land preparation involves making a suitable environment for crop establishment. Activities may include clearing vegetation, removing unwanted materials, tillage and preparing planting beds where appropriate. The methods used depend on soil type, crop requirements, climate and available resources. Seed selection is equally important. Farmers should select suitable varieties that are healthy, viable, appropriate for the local environment and obtained from reliable sources.",
          keyTerms: [
            "Land preparation: Activities carried out to prepare land for planting.",
            "Tillage: Mechanical preparation or disturbance of soil.",
            "Seed viability: The ability of a seed to germinate under suitable conditions.",
            "Seed variety: A particular type of crop with identifiable characteristics.",
            "Planting bed: A prepared area where crops are established."
          ],
          example: "A maize farmer may select a suitable improved variety recommended for the local growing conditions.",
          activity: "Write five characteristics of good-quality planting seeds.",
          questions: [
            {
              question: "What is land preparation?",
              answer: "Preparing land to create suitable conditions for planting."
            },
            {
              question: "What does seed viability mean?",
              answer: "The ability of a seed to germinate under suitable conditions."
            }
          ]
        },

        {
          title: "4. Planting Methods and Crop Establishment",
          explanation: "Planting is the process of placing seeds or planting materials in a suitable growing environment. Common methods include direct seeding, transplanting and vegetative propagation. Direct seeding involves placing seeds directly in the field. Transplanting involves moving young seedlings from a nursery to the field. Vegetative propagation uses plant parts such as stems, roots or tubers. The appropriate method depends on the crop species and production system.",
          keyTerms: [
            "Direct seeding: Planting seeds directly in the field.",
            "Transplanting: Moving young plants from a nursery to a growing site.",
            "Seedling: A young plant that has developed from a seed.",
            "Vegetative propagation: Producing new plants from plant parts.",
            "Germination: The process through which a seed begins to grow."
          ],
          example: "Rice may be established through direct seeding or transplanting, depending on the production system.",
          activity: "Compare direct seeding and transplanting.",
          questions: [
            {
              question: "What is transplanting?",
              answer: "Moving young plants from a nursery to a growing site."
            },
            {
              question: "What is vegetative propagation?",
              answer: "Producing new plants from parts of an existing plant."
            }
          ]
        },

        {
          title: "5. Soil Fertility and Crop Nutrition",
          explanation: "Soil fertility refers to the ability of soil to supply nutrients required for plant growth. Plants need nutrients such as nitrogen, phosphorus and potassium, together with several secondary and micronutrients. Organic matter improves soil structure and supports soil organisms. Nutrient management may involve organic materials, mineral fertilisers and suitable crop rotations. Soil testing and locally appropriate recommendations help farmers make responsible nutrient management decisions.",
          keyTerms: [
            "Soil fertility: The ability of soil to supply plant nutrients.",
            "Nitrogen: A nutrient important for leaf and stem development.",
            "Phosphorus: A nutrient involved in energy transfer and root development.",
            "Potassium: A nutrient involved in plant regulation and general health.",
            "Organic matter: Material from decomposed plant and animal remains.",
            "Soil testing: Examining soil to understand its properties and nutrient status."
          ],
          example: "A soil test can help a farmer understand whether a field requires particular nutrients.",
          activity: "Explain the functions of nitrogen, phosphorus and potassium in crop production.",
          questions: [
            {
              question: "What is soil fertility?",
              answer: "The ability of soil to supply nutrients required by plants."
            },
            {
              question: "Name the three major primary plant nutrients.",
              answer: "Nitrogen, phosphorus and potassium."
            }
          ]
        },

        {
          title: "6. Crop Management and Protection",
          explanation: "Crop management includes activities that support healthy crop development throughout the growing season. These may include weed management, suitable irrigation, mulching, crop rotation, monitoring pests and preventing diseases. Weeds compete with crops for light, water and nutrients. Pests and diseases can reduce crop quality and yield. Integrated pest management combines appropriate cultural, biological and other approved control methods while considering environmental and human safety.",
          keyTerms: [
            "Weed: A plant growing where it is unwanted.",
            "Pest: An organism that can damage crops.",
            "Plant disease: A harmful condition affecting plant health.",
            "Irrigation: Supplying water to crops when needed.",
            "Mulching: Covering soil with suitable material.",
            "Integrated pest management: Combining suitable methods to manage crop pests."
          ],
          example: "Crop rotation can help interrupt the life cycles of some pests and diseases.",
          activity: "List five crop management practices and explain their importance.",
          questions: [
            {
              question: "What is irrigation?",
              answer: "Supplying water to crops when needed."
            },
            {
              question: "What is integrated pest management?",
              answer: "Combining suitable methods to manage pests responsibly."
            }
          ]
        },

        {
          title: "7. Harvesting and Post-Harvest Management",
          explanation: "Harvesting is the process of collecting mature crops from the field. The appropriate harvesting stage depends on the crop and its intended use. Post-harvest management includes cleaning, sorting, grading, drying where appropriate, packaging, transportation and storage. Poor handling after harvest can lead to physical damage, contamination and losses. Proper storage conditions help maintain crop quality and reduce waste.",
          keyTerms: [
            "Harvesting: Collecting mature crops.",
            "Post-harvest management: Activities carried out after harvesting.",
            "Grading: Grouping produce according to quality or size.",
            "Storage: Keeping harvested products under suitable conditions.",
            "Post-harvest loss: Reduction in quantity or quality after harvesting."
          ],
          example: "Properly dried and stored grains are less likely to suffer losses caused by excess moisture.",
          activity: "Draw a flowchart showing the stages from harvesting maize to storing it.",
          questions: [
            {
              question: "What is harvesting?",
              answer: "Collecting mature crops from the field."
            },
            {
              question: "What is post-harvest management?",
              answer: "Activities carried out after crops have been harvested."
            }
          ]
        },

        {
          title: "8. Sustainable Crop Production",
          explanation: "Sustainable crop production aims to produce crops while protecting soil, water, biodiversity and other natural resources. Practices include crop rotation, appropriate soil conservation, responsible water use, integrated pest management and maintaining soil organic matter. Climate-smart agriculture also considers changing weather conditions and methods that improve resilience. Sustainable production helps maintain agricultural productivity for future generations.",
          keyTerms: [
            "Sustainable agriculture: Farming that protects resources for present and future needs.",
            "Crop rotation: Growing different crops in sequence on the same land.",
            "Soil conservation: Protecting soil from degradation.",
            "Biodiversity: The variety of living organisms.",
            "Climate resilience: The ability to cope with climate-related challenges."
          ],
          example: "Rotating maize with legumes can help diversify production and support soil management.",
          activity: "Write a short essay on five ways farmers can protect soil and water.",
          questions: [
            {
              question: "What is crop rotation?",
              answer: "Growing different crops in sequence on the same land."
            },
            {
              question: "Why is sustainable crop production important?",
              answer: "It protects natural resources and supports long-term food production."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "Define crop production.",
          answer: "The cultivation of plants for food and other useful purposes."
        },
        {
          question: "Mention three cereal crops.",
          answer: "Maize, rice and millet."
        },
        {
          question: "What is seed viability?",
          answer: "The ability of a seed to germinate under suitable conditions."
        },
        {
          question: "Define transplanting.",
          answer: "Moving young plants from a nursery to a growing site."
        },
        {
          question: "Name the three major primary plant nutrients.",
          answer: "Nitrogen, phosphorus and potassium."
        },
        {
          question: "What is irrigation?",
          answer: "Supplying water to crops when needed."
        },
        {
          question: "Define integrated pest management.",
          answer: "Combining suitable methods to manage crop pests responsibly."
        },
        {
          question: "What is harvesting?",
          answer: "Collecting mature crops from the field."
        },
        {
          question: "What is post-harvest loss?",
          answer: "Reduction in the quantity or quality of produce after harvesting."
        },
        {
          question: "Explain crop rotation.",
          answer: "Growing different crops in sequence on the same land."
        }
      ],

      summary: "Crop production involves selecting suitable crops and seeds, preparing land, establishing plants, managing nutrients and pests, harvesting and storing produce. Sustainable crop management supports food security, farm income and long-term environmental protection."
    },

    {
      id: "soil-science",
      title: "Soil Science",
      faculty: "Agriculture",
      level: "Beginner",
      duration: "8 Lessons",

      description: "A detailed introduction to soil formation, soil properties, soil types, soil fertility, soil organisms, soil conservation and soil management.",

      objectives: [
        "Understand the meaning and importance of soil science.",
        "Explain how soil is formed.",
        "Identify the major components of soil.",
        "Understand physical and chemical soil properties.",
        "Identify common soil types and soil horizons.",
        "Understand soil fertility and nutrient availability.",
        "Explain the role of soil organisms.",
        "Understand soil conservation and sustainable management."
      ],

      lessons: [
        {
          title: "1. Introduction to Soil Science",
          explanation: "Soil science is the scientific study of soil, including its formation, composition, properties, classification and management. Soil is a natural resource that supports plant growth and provides habitats for many organisms. It also stores and filters water, recycles nutrients and supports agricultural production. Farmers and agricultural professionals study soil to understand how to maintain fertility and improve crop productivity.",
          keyTerms: [
            "Soil science: The scientific study of soil.",
            "Soil: A natural material made from mineral particles, organic matter, water and air.",
            "Soil fertility: The ability of soil to supply nutrients for plant growth.",
            "Soil management: Practices used to maintain or improve soil condition."
          ],
          example: "A farmer who tests soil before planting maize is applying knowledge from soil science.",
          activity: "Write five reasons why soil is important to agriculture and the environment.",
          questions: [
            {
              question: "What is soil science?",
              answer: "The scientific study of soil and its properties."
            },
            {
              question: "Mention two functions of soil.",
              answer: "Supporting plant growth and storing water."
            }
          ]
        },

        {
          title: "2. Soil Formation and Development",
          explanation: "Soil forms gradually through the weathering of rocks and the accumulation and decomposition of organic materials. Weathering can occur through physical, chemical and biological processes. Climate, parent material, organisms, topography and time influence soil development. These factors help explain why soils differ in colour, texture, depth and fertility from one location to another.",
          keyTerms: [
            "Weathering: The breakdown or alteration of rocks.",
            "Parent material: The material from which soil develops.",
            "Organic matter: Material from decomposed plant and animal remains.",
            "Topography: The shape and arrangement of land surfaces.",
            "Soil formation: The process through which soil develops."
          ],
          example: "Rock fragments gradually break down and contribute mineral materials to developing soil.",
          activity: "Explain the five major factors that influence soil formation.",
          questions: [
            {
              question: "What is weathering?",
              answer: "The breakdown or alteration of rocks."
            },
            {
              question: "Name two factors that influence soil formation.",
              answer: "Climate and parent material."
            }
          ]
        },

        {
          title: "3. Components of Soil",
          explanation: "Soil contains four major components: mineral matter, organic matter, water and air. Mineral particles form much of the soil's solid structure. Organic matter comes from decomposed plant and animal materials. Soil water carries dissolved nutrients, while soil air occupies spaces between particles. The proportions of these components influence soil structure, drainage, aeration and plant growth.",
          keyTerms: [
            "Mineral matter: Inorganic particles derived mainly from rocks.",
            "Organic matter: Decomposed material from living organisms.",
            "Soil water: Water held within soil spaces.",
            "Soil air: Air present in spaces between soil particles.",
            "Pore space: Empty spaces within soil that may contain water or air."
          ],
          example: "A well-structured agricultural soil contains mineral particles, organic matter, water and air.",
          activity: "Draw a labelled diagram showing the four major components of soil.",
          questions: [
            {
              question: "Name the four major components of soil.",
              answer: "Mineral matter, organic matter, water and air."
            },
            {
              question: "What is pore space?",
              answer: "The spaces between soil particles that may contain water or air."
            }
          ]
        },

        {
          title: "4. Physical Properties of Soil",
          explanation: "Physical soil properties describe the physical characteristics of soil. Important properties include texture, structure, colour, porosity, permeability and bulk density. Soil texture depends on the relative proportions of sand, silt and clay. Soil structure describes how particles are arranged into aggregates. These properties influence water movement, air circulation, root development and the ease of cultivation.",
          keyTerms: [
            "Soil texture: The relative proportions of sand, silt and clay.",
            "Soil structure: The arrangement of soil particles into aggregates.",
            "Porosity: The amount of pore space in soil.",
            "Permeability: The ability of soil to allow water to pass through.",
            "Bulk density: The mass of dry soil per unit volume."
          ],
          example: "Sandy soil generally allows water to drain more quickly than many clay-rich soils.",
          activity: "Compare sandy, silty and clayey soils using their general characteristics.",
          questions: [
            {
              question: "What determines soil texture?",
              answer: "The relative proportions of sand, silt and clay."
            },
            {
              question: "What is soil permeability?",
              answer: "The ability of soil to allow water to pass through."
            }
          ]
        },

        {
          title: "5. Soil Types and Soil Horizons",
          explanation: "Soils are commonly described according to their texture, development and other characteristics. Sandy soils contain relatively large particles, while clayey soils contain very fine particles. Loamy soils contain a mixture of sand, silt and clay and may have useful agricultural properties. A soil profile is a vertical section showing different layers called horizons. These horizons differ in colour, texture, organic matter and other properties.",
          keyTerms: [
            "Sandy soil: Soil with a relatively high proportion of sand.",
            "Clayey soil: Soil with a relatively high proportion of clay.",
            "Loamy soil: Soil containing a mixture of sand, silt and clay.",
            "Soil profile: A vertical section showing soil layers.",
            "Soil horizon: A distinct layer within a soil profile."
          ],
          example: "The A horizon is commonly a topsoil layer containing mineral material and organic matter.",
          activity: "Draw a simple soil profile and label the major horizons.",
          questions: [
            {
              question: "What is a soil profile?",
              answer: "A vertical section showing different soil layers."
            },
            {
              question: "What is loamy soil?",
              answer: "Soil containing a mixture of sand, silt and clay."
            }
          ]
        },

        {
          title: "6. Soil Chemistry and Fertility",
          explanation: "Soil chemistry studies the chemical properties and reactions of soil. Soil pH influences nutrient availability and the activity of soil organisms. Nutrients such as nitrogen, phosphorus and potassium are essential for plant growth. Soil organic matter contributes to nutrient cycling and soil structure. Soil testing provides useful information for making appropriate fertiliser and soil management decisions.",
          keyTerms: [
            "Soil pH: A measure of soil acidity or alkalinity.",
            "Nutrient availability: The extent to which nutrients can be accessed by plants.",
            "Nitrogen: A nutrient important for plant growth.",
            "Phosphorus: A nutrient involved in energy transfer and root development.",
            "Potassium: A nutrient involved in plant regulation.",
            "Soil testing: Examination of soil properties and nutrient status."
          ],
          example: "A soil test can help determine whether a field requires particular nutrients or soil amendments.",
          activity: "Explain why farmers should test soil before making major fertiliser decisions.",
          questions: [
            {
              question: "What does soil pH measure?",
              answer: "The acidity or alkalinity of soil."
            },
            {
              question: "Name the three major primary plant nutrients.",
              answer: "Nitrogen, phosphorus and potassium."
            }
          ]
        },

        {
          title: "7. Soil Organisms and Biological Activity",
          explanation: "Soil contains many living organisms, including bacteria, fungi, earthworms, insects and other small animals. These organisms contribute to decomposition, nutrient cycling, soil structure and biological activity. Some microorganisms help make nutrients available to plants, while others may cause plant diseases. A healthy soil ecosystem supports sustainable agricultural production.",
          keyTerms: [
            "Soil organism: A living organism found in soil.",
            "Microorganism: A microscopic living organism.",
            "Bacteria: Single-celled microorganisms.",
            "Fungi: Organisms that include yeasts and moulds.",
            "Decomposition: The breakdown of dead organic materials.",
            "Nutrient cycling: The movement and reuse of nutrients in an ecosystem."
          ],
          example: "Earthworms contribute to soil mixing and the development of soil structure.",
          activity: "List five soil organisms and explain their roles in soil.",
          questions: [
            {
              question: "What is decomposition?",
              answer: "The breakdown of dead organic materials."
            },
            {
              question: "How can earthworms benefit soil?",
              answer: "They contribute to soil mixing and improved soil structure."
            }
          ]
        },

        {
          title: "8. Soil Conservation and Sustainable Management",
          explanation: "Soil conservation involves protecting soil from erosion, nutrient loss, compaction and other forms of degradation. Common practices include maintaining vegetation cover, contour farming, mulching, crop rotation, appropriate tillage and planting cover crops. Sustainable soil management maintains soil productivity while protecting water resources and biodiversity. Farmers should select practices suitable for local soil and climate conditions.",
          keyTerms: [
            "Soil conservation: Protecting soil from degradation.",
            "Soil erosion: Removal of topsoil by water, wind or other forces.",
            "Mulching: Covering soil with suitable materials.",
            "Contour farming: Farming along the natural contours of sloping land.",
            "Cover crop: A crop grown mainly to protect and improve soil.",
            "Soil degradation: Decline in soil quality and productive capacity."
          ],
          example: "Maintaining vegetation cover can reduce the impact of rainfall on exposed soil.",
          activity: "Write five ways farmers can reduce soil erosion in their communities.",
          questions: [
            {
              question: "What is soil erosion?",
              answer: "The removal of soil by water, wind or other forces."
            },
            {
              question: "Mention two soil conservation practices.",
              answer: "Mulching and contour farming."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "Define soil science.",
          answer: "The scientific study of soil and its properties."
        },
        {
          question: "What is weathering?",
          answer: "The breakdown or alteration of rocks."
        },
        {
          question: "Name the four major components of soil.",
          answer: "Mineral matter, organic matter, water and air."
        },
        {
          question: "What determines soil texture?",
          answer: "The proportions of sand, silt and clay."
        },
        {
          question: "Define soil profile.",
          answer: "A vertical section showing different soil layers."
        },
        {
          question: "What does soil pH measure?",
          answer: "Soil acidity or alkalinity."
        },
        {
          question: "Mention two important soil organisms.",
          answer: "Earthworms and bacteria."
        },
        {
          question: "What is decomposition?",
          answer: "The breakdown of dead organic materials."
        },
        {
          question: "Define soil erosion.",
          answer: "The removal of soil by water, wind or other forces."
        },
        {
          question: "Mention three soil conservation practices.",
          answer: "Mulching, crop rotation and contour farming."
        }
      ],

      summary: "Soil science helps learners understand how soil forms, what it contains, how its physical and chemical properties influence plant growth, and how it can be conserved. Proper soil management is essential for productive and sustainable agriculture."
    },

