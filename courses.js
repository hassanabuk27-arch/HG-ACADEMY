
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

    {
      id: "animal-production",
      title: "Animal Production",
      faculty: "Agriculture",
      level: "Beginner",
      duration: "8 Lessons",

      description: "This course introduces students to the principles and practices of animal production. It explains livestock management, animal nutrition, breeding, housing, health management, and the economic importance of livestock farming.",

      objectives: [
        "Understand the meaning and importance of animal production.",
        "Identify common livestock animals and their uses.",
        "Understand basic animal nutrition.",
        "Learn the principles of animal breeding.",
        "Understand livestock housing and management.",
        "Recognize the importance of animal welfare.",
        "Understand basic livestock health and disease prevention.",
        "Explain the economic importance of livestock farming."
      ],

      lessons: [
        {
          title: "Lesson 1: Introduction to Animal Production",
          explanation: "Animal production is a branch of agriculture concerned with raising and managing domesticated animals for useful products such as meat, milk, eggs, hides, skins, and other materials. It also provides income and employment opportunities. Common livestock animals include cattle, goats, sheep, poultry, pigs, and rabbits.",
          keyTerms: [
            "Livestock: Domesticated animals raised by people.",
            "Animal production: The management of animals for useful products.",
            "Poultry: Domesticated birds such as chickens and turkeys.",
            "Livestock farming: Keeping animals for food and income."
          ],
          example: "A farmer who raises chickens to produce eggs is involved in animal production.",
          activity: "List five livestock animals commonly raised in your community.",
          questions: [
            {
              question: "What is animal production?",
              answer: "It is the raising and management of animals for useful products and services."
            },
            {
              question: "Mention three livestock animals.",
              answer: "Cattle, goats, and sheep."
            }
          ]
        },

        {
          title: "Lesson 2: Types of Livestock and Their Importance",
          explanation: "Livestock can be classified into different groups. Cattle provide milk, meat, hides, and sometimes farm power. Goats and sheep provide meat, milk, and skins. Poultry birds provide eggs and meat. Rabbits provide meat and can be raised on relatively small farms. Livestock also contributes to household income, food security, employment, and agricultural development.",
          keyTerms: [
            "Cattle: Animals such as cows and bulls.",
            "Small ruminants: Animals such as goats and sheep.",
            "Poultry: Domesticated birds kept for production.",
            "Food security: Reliable access to sufficient food."
          ],
          example: "A household may keep goats as a source of income and food.",
          activity: "Create a table showing four livestock animals and the products obtained from each.",
          questions: [
            {
              question: "What products do poultry birds provide?",
              answer: "Eggs and meat."
            },
            {
              question: "Mention two economic benefits of livestock farming.",
              answer: "Income generation and employment."
            }
          ]
        },

        {
          title: "Lesson 3: Animal Nutrition and Feeding",
          explanation: "Animal nutrition deals with the food substances animals need for growth, reproduction, health, and production. Important nutrients include carbohydrates, proteins, fats, vitamins, minerals, and water. Different animals have different feeding requirements. A balanced diet provides the nutrients needed by an animal in suitable proportions. Clean water should always be available.",
          keyTerms: [
            "Nutrition: The process of obtaining and using nutrients.",
            "Protein: A nutrient important for growth and body development.",
            "Carbohydrates: Important sources of energy.",
            "Vitamins: Nutrients needed for normal body functions.",
            "Balanced diet: Food containing required nutrients in suitable proportions."
          ],
          example: "Poultry feed is formulated to provide energy, protein, vitamins, and minerals.",
          activity: "Identify five nutrients required by livestock animals.",
          questions: [
            {
              question: "Why do animals need protein?",
              answer: "Protein supports growth and body development."
            },
            {
              question: "Why is clean water important?",
              answer: "It supports digestion, body functions, and general health."
            }
          ]
        },

        {
          title: "Lesson 4: Animal Breeding and Reproduction",
          explanation: "Animal breeding involves selecting animals with desirable inherited characteristics for reproduction. Farmers may select animals based on health, productivity, growth, and adaptation to the environment. Reproduction allows livestock populations to continue. Responsible breeding considers animal welfare, genetic diversity, and the suitability of animals to local conditions.",
          keyTerms: [
            "Breeding: The process of producing offspring.",
            "Reproduction: The biological process through which new animals are produced.",
            "Heredity: The passing of characteristics from parents to offspring.",
            "Genetic diversity: Variation in inherited characteristics."
          ],
          example: "A farmer may select healthy cattle with good milk-producing characteristics for a breeding programme.",
          activity: "Write down four characteristics a farmer may consider when selecting breeding animals.",
          questions: [
            {
              question: "What is animal breeding?",
              answer: "It is the selection and mating of animals to produce offspring with desirable characteristics."
            },
            {
              question: "What is heredity?",
              answer: "The passing of characteristics from parents to offspring."
            }
          ]
        },

        {
          title: "Lesson 5: Livestock Housing and Management",
          explanation: "Livestock housing provides animals with protection from harsh weather, predators, and environmental hazards. Good housing should provide enough space, ventilation, drainage, lighting, and access to clean water. Housing requirements differ according to animal species, age, and production purpose. Good management also includes proper feeding, hygiene, record keeping, and responsible handling.",
          keyTerms: [
            "Ventilation: The movement of fresh air through a building.",
            "Drainage: The removal of excess water.",
            "Hygiene: Practices that maintain cleanliness.",
            "Livestock management: Organizing the daily care of farm animals."
          ],
          example: "A poultry house needs suitable ventilation and enough space for the birds.",
          activity: "Describe four features of a good livestock house.",
          questions: [
            {
              question: "Why is ventilation important in animal housing?",
              answer: "It allows fresh air to enter and helps maintain a suitable environment."
            },
            {
              question: "Mention two features of good livestock housing.",
              answer: "Adequate space and proper drainage."
            }
          ]
        },

        {
          title: "Lesson 6: Animal Health and Welfare",
          explanation: "Animal health management focuses on maintaining the wellbeing of livestock and reducing the risk of disease. Good practices include providing clean housing, suitable nutrition, clean water, careful observation, and seeking qualified veterinary assistance when animals appear unwell. Animal welfare means protecting animals from unnecessary suffering and providing suitable living conditions. Vaccination and other preventive measures should follow professional veterinary guidance.",
          keyTerms: [
            "Animal health: The physical wellbeing of an animal.",
            "Animal welfare: The responsible treatment and care of animals.",
            "Veterinarian: A trained professional who provides animal healthcare.",
            "Prevention: Actions taken to reduce the risk of disease."
          ],
          example: "A livestock farmer who notices unusual behaviour in an animal should seek advice from a qualified veterinarian.",
          activity: "Explain four ways farmers can support animal welfare.",
          questions: [
            {
              question: "Who is a veterinarian?",
              answer: "A trained professional who provides healthcare for animals."
            },
            {
              question: "What does animal welfare mean?",
              answer: "The responsible care and protection of animals."
            }
          ]
        },

        {
          title: "Lesson 7: Livestock Products and Marketing",
          explanation: "Livestock products include meat, milk, eggs, hides, skins, wool, and manure. These products support food supply and other industries. Livestock marketing involves buying and selling animals and their products. Farmers should understand product quality, customer needs, transportation, storage, and market prices. Proper handling and food safety practices are important when dealing with animal products.",
          keyTerms: [
            "Livestock products: Useful materials obtained from farm animals.",
            "Marketing: Activities involved in selling products.",
            "Food safety: Practices that protect food from contamination.",
            "Value addition: Improving a product to increase its usefulness or value."
          ],
          example: "A poultry farmer may sell eggs to shops, restaurants, and households.",
          activity: "Identify five livestock products and explain how each is used.",
          questions: [
            {
              question: "Mention three livestock products.",
              answer: "Meat, milk, and eggs."
            },
            {
              question: "What is livestock marketing?",
              answer: "The activities involved in selling livestock and their products."
            }
          ]
        },

        {
          title: "Lesson 8: Challenges and Opportunities in Animal Production",
          explanation: "Animal production offers opportunities for entrepreneurship, employment, food supply, and income generation. However, farmers may face challenges such as high feed costs, disease risks, inadequate finance, poor infrastructure, and unstable market prices. Good planning, record keeping, responsible management, access to veterinary services, and market research can help farmers make informed decisions.",
          keyTerms: [
            "Entrepreneurship: Starting and managing a business.",
            "Production cost: The expenses involved in producing goods.",
            "Market research: Collecting information about customers and markets.",
            "Record keeping: Maintaining organized business information."
          ],
          example: "A farmer who records feed expenses and sales can better understand the financial performance of the farm.",
          activity: "Identify three challenges facing livestock farmers in Nigeria and suggest possible solutions.",
          questions: [
            {
              question: "Mention two challenges in animal production.",
              answer: "High feed costs and livestock disease risks."
            },
            {
              question: "Why is record keeping important?",
              answer: "It helps farmers monitor expenses, sales, and farm performance."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "Define animal production.",
          answer: "The raising and management of animals for useful products and services."
        },
        {
          question: "Mention four livestock animals.",
          answer: "Cattle, goats, sheep, and poultry."
        },
        {
          question: "List four nutrients required by animals.",
          answer: "Proteins, carbohydrates, fats, and vitamins."
        },
        {
          question: "What is animal breeding?",
          answer: "The selection and mating of animals to produce offspring with desirable characteristics."
        },
        {
          question: "Mention three features of good livestock housing.",
          answer: "Adequate space, ventilation, and proper drainage."
        },
        {
          question: "Who provides professional healthcare for animals?",
          answer: "A qualified veterinarian."
        },
        {
          question: "What is animal welfare?",
          answer: "The responsible care and protection of animals."
        },
        {
          question: "Mention four livestock products.",
          answer: "Meat, milk, eggs, and hides."
        },
        {
          question: "State two challenges facing livestock farmers.",
          answer: "High feed costs and disease risks."
        },
        {
          question: "Why is record keeping important in livestock farming?",
          answer: "It helps farmers monitor costs, sales, and farm performance."
        }
      ],

      summary: "Animal production is an important branch of agriculture. It contributes to food security, employment, income generation, and economic development. Successful livestock farming depends on good nutrition, responsible breeding, suitable housing, animal welfare, health management, and effective marketing."
    },

    {
      id: "agricultural-economics",
      title: "Agricultural Economics",
      faculty: "Agriculture",
      level: "Beginner",
      duration: "8 Lessons",

      description: "This course introduces students to the economic principles used in agriculture. It explains agricultural resources, production costs, farm income, demand and supply, pricing, marketing, financial planning, and the role of agriculture in economic development.",

      objectives: [
        "Understand the meaning and importance of agricultural economics.",
        "Identify the major resources used in agricultural production.",
        "Understand agricultural production costs and revenue.",
        "Explain demand and supply in agricultural markets.",
        "Understand agricultural pricing and marketing.",
        "Learn the importance of farm budgeting.",
        "Understand agricultural finance and investment.",
        "Explain the contribution of agriculture to economic development."
      ],

      lessons: [
        {
          title: "Lesson 1: Introduction to Agricultural Economics",
          explanation: "Agricultural economics is the study of how economic principles are applied to agriculture. It examines how farmers use limited resources such as land, labour, capital, and management to produce agricultural goods and services. It also studies the distribution, marketing, and consumption of agricultural products. The subject helps farmers make better economic decisions.",
          keyTerms: [
            "Agricultural economics: The application of economic principles to agriculture.",
            "Resources: Inputs used to produce goods and services.",
            "Production: The process of creating goods and services.",
            "Decision-making: Choosing the best available option."
          ],
          example: "A farmer compares the cost of growing maize with the expected income before deciding how much land to cultivate.",
          activity: "Explain the meaning of agricultural economics in your own words.",
          questions: [
            {
              question: "What is agricultural economics?",
              answer: "It is the application of economic principles to agricultural activities."
            },
            {
              question: "Why is agricultural economics important?",
              answer: "It helps farmers use resources efficiently and make better financial decisions."
            }
          ]
        },

        {
          title: "Lesson 2: Factors of Agricultural Production",
          explanation: "Agricultural production depends on four major factors: land, labour, capital, and entrepreneurship or management. Land includes soil, water, and natural resources. Labour refers to human effort used on the farm. Capital includes money, machinery, tools, buildings, and other assets. Entrepreneurship involves organizing resources, making decisions, and accepting business responsibilities.",
          keyTerms: [
            "Land: Natural resources used in production.",
            "Labour: Human effort used in production.",
            "Capital: Assets and funds used to support production.",
            "Entrepreneurship: Organizing and managing a business."
          ],
          example: "A poultry farmer uses land for housing, labour for daily management, capital for equipment, and management skills to run the farm.",
          activity: "Identify the four major factors of production and give one agricultural example of each.",
          questions: [
            {
              question: "Mention the four factors of production.",
              answer: "Land, labour, capital, and entrepreneurship."
            },
            {
              question: "What is labour in agriculture?",
              answer: "Human effort used to carry out agricultural activities."
            }
          ]
        },

        {
          title: "Lesson 3: Agricultural Production Costs and Revenue",
          explanation: "Production costs are the expenses incurred when producing agricultural goods. Examples include seeds, fertilizers, animal feed, labour, transportation, and equipment maintenance. Revenue is the money received from selling agricultural products. Profit is the amount remaining after total production costs have been subtracted from total revenue. Understanding these concepts helps farmers assess the financial performance of their farms.",
          keyTerms: [
            "Cost: Money spent on production.",
            "Revenue: Money received from sales.",
            "Profit: Revenue minus total costs.",
            "Loss: A situation where total costs exceed revenue.",
            "Fixed cost: A cost that does not change directly with production volume in the short run.",
            "Variable cost: A cost that changes with production volume."
          ],
          example: "If a farmer receives ₦200,000 from sales and spends ₦150,000 on production, the profit is ₦50,000.",
          activity: "Calculate the profit when total revenue is ₦350,000 and total production costs are ₦275,000.",
          questions: [
            {
              question: "What is revenue?",
              answer: "The money received from selling goods or services."
            },
            {
              question: "How is profit calculated?",
              answer: "Profit = Total Revenue - Total Cost."
            }
          ]
        },

        {
          title: "Lesson 4: Demand and Supply in Agriculture",
          explanation: "Demand refers to the quantity of a product consumers are willing and able to buy at different prices during a given period. Supply refers to the quantity producers are willing and able to sell. Generally, when the price of a product rises, quantity demanded tends to fall, while quantity supplied tends to rise, assuming other factors remain unchanged. Weather, production costs, income, consumer preferences, and transportation can also affect agricultural markets.",
          keyTerms: [
            "Demand: Quantity consumers are willing and able to buy.",
            "Supply: Quantity producers are willing and able to sell.",
            "Market: A system where buyers and sellers exchange goods.",
            "Equilibrium: A situation where quantity demanded equals quantity supplied."
          ],
          example: "During a period of high tomato production, the market may experience increased supply and lower prices.",
          activity: "Explain how a poor harvest can affect the supply and price of maize.",
          questions: [
            {
              question: "What is demand?",
              answer: "The quantity consumers are willing and able to buy at different prices."
            },
            {
              question: "What may happen to prices when agricultural supply decreases?",
              answer: "Prices may increase if demand remains unchanged."
            }
          ]
        },

        {
          title: "Lesson 5: Agricultural Marketing and Pricing",
          explanation: "Agricultural marketing involves all activities that move farm products from producers to consumers. These activities include harvesting, grading, packaging, storage, transportation, advertising, and selling. Agricultural prices are influenced by supply, demand, quality, season, location, and market competition. Effective marketing helps farmers reach customers and receive reasonable value for their products.",
          keyTerms: [
            "Marketing: Activities involved in promoting and selling products.",
            "Grading: Classifying products according to quality.",
            "Packaging: Preparing products for protection and presentation.",
            "Market price: The price at which a product is bought or sold."
          ],
          example: "A farmer packages clean, graded rice before supplying it to retail shops.",
          activity: "Describe four activities involved in marketing agricultural products.",
          questions: [
            {
              question: "What is agricultural marketing?",
              answer: "The activities involved in moving agricultural products from producers to consumers."
            },
            {
              question: "Mention two factors that influence agricultural prices.",
              answer: "Demand and supply."
            }
          ]
        },

        {
          title: "Lesson 6: Farm Budgeting and Financial Planning",
          explanation: "A farm budget is a financial plan that estimates expected income and expenses over a particular period. It helps farmers determine how much money may be required for production and how much income may be generated. Financial planning involves setting priorities, managing cash flow, keeping records, and preparing for unexpected expenses. A realistic budget helps reduce financial uncertainty.",
          keyTerms: [
            "Budget: A plan of expected income and expenses.",
            "Cash flow: The movement of money into and out of a business.",
            "Financial planning: Organizing money to achieve financial goals.",
            "Record keeping: Maintaining accurate financial information."
          ],
          example: "A maize farmer prepares a budget for seeds, fertilizer, labour, transportation, and expected sales.",
          activity: "Prepare a simple farm budget using five expense categories and one expected income figure.",
          questions: [
            {
              question: "What is a farm budget?",
              answer: "A financial plan showing expected farm income and expenses."
            },
            {
              question: "Why is financial record keeping important?",
              answer: "It helps farmers monitor income, expenses, and business performance."
            }
          ]
        },

        {
          title: "Lesson 7: Agricultural Finance and Investment",
          explanation: "Agricultural finance concerns the money needed to establish, operate, and expand agricultural businesses. Sources may include personal savings, cooperatives, banks, government programmes, and private investors. Agricultural investment can involve land improvement, irrigation, machinery, storage, livestock, and processing facilities. Before accepting financing, farmers should understand the repayment conditions, risks, and expected benefits.",
          keyTerms: [
            "Finance: Money available for business activities.",
            "Investment: Money or resources committed to achieve future benefits.",
            "Loan: Money borrowed with an obligation to repay.",
            "Cooperative: An organization owned and operated by members for shared benefits."
          ],
          example: "A farmers' cooperative may combine members' savings to support the purchase of shared agricultural equipment.",
          activity: "List four possible sources of agricultural finance.",
          questions: [
            {
              question: "What is agricultural finance?",
              answer: "The money needed to establish and operate agricultural activities."
            },
            {
              question: "Mention two possible sources of agricultural finance.",
              answer: "Personal savings and cooperative societies."
            }
          ]
        },

        {
          title: "Lesson 8: Agriculture and Economic Development",
          explanation: "Agriculture contributes to economic development by providing food, employment, raw materials, income, and export opportunities. It supports industries such as food processing, textiles, animal feed production, and transportation. Agricultural development can also improve rural infrastructure and create business opportunities. Investment in education, research, technology, storage, and transportation can strengthen the agricultural sector.",
          keyTerms: [
            "Economic development: Improvement in economic wellbeing and productive capacity.",
            "Employment: Work opportunities for people.",
            "Raw materials: Basic materials used in manufacturing.",
            "Export: Goods sold to another country.",
            "Value chain: The activities involved in producing and delivering a product."
          ],
          example: "A tomato farm can support transport workers, market traders, food processors, and retailers.",
          activity: "Explain five ways agriculture contributes to Nigeria's economy.",
          questions: [
            {
              question: "Mention three contributions of agriculture to economic development.",
              answer: "Food supply, employment, and raw materials for industries."
            },
            {
              question: "What is an agricultural value chain?",
              answer: "The connected activities involved in producing, processing, transporting, and selling agricultural products."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "Define agricultural economics.",
          answer: "The application of economic principles to agricultural activities."
        },
        {
          question: "Mention the four factors of production.",
          answer: "Land, labour, capital, and entrepreneurship."
        },
        {
          question: "What is revenue?",
          answer: "Money received from selling goods or services."
        },
        {
          question: "Calculate profit when revenue is ₦500,000 and total cost is ₦380,000.",
          answer: "₦120,000."
        },
        {
          question: "Define demand.",
          answer: "The quantity consumers are willing and able to buy at different prices."
        },
        {
          question: "What is supply?",
          answer: "The quantity producers are willing and able to sell."
        },
        {
          question: "Mention three agricultural marketing activities.",
          answer: "Packaging, transportation, and selling."
        },
        {
          question: "What is a farm budget?",
          answer: "A plan of expected farm income and expenses."
        },
        {
          question: "Mention three sources of agricultural finance.",
          answer: "Personal savings, banks, and cooperative societies."
        },
        {
          question: "State four contributions of agriculture to economic development.",
          answer: "Food supply, employment, raw materials, and export earnings."
        }
      ],

      summary: "Agricultural economics helps farmers and agricultural businesses make informed decisions about production, costs, income, marketing, finance, and investment. Understanding economic principles improves resource management and supports agricultural growth and national development."
    },

    {
      id: "farm-management",
      title: "Farm Management",
      faculty: "Agriculture",
      level: "Beginner",
      duration: "8 Lessons",

      description: "This course introduces students to the principles of managing agricultural businesses. It explains farm planning, organization, decision-making, financial management, labour management, farm records, risk management, and evaluating farm performance.",

      objectives: [
        "Understand the meaning and importance of farm management.",
        "Learn how to plan and organize a farm business.",
        "Understand farm decision-making.",
        "Identify the major resources required for farm operations.",
        "Understand farm budgeting and financial management.",
        "Learn the importance of farm records.",
        "Understand agricultural risks and risk management.",
        "Evaluate farm performance and productivity."
      ],

      lessons: [
        {
          title: "Lesson 1: Introduction to Farm Management",
          explanation: "Farm management is the process of planning, organizing, directing, and controlling farm activities to achieve specific goals. It involves making decisions about the use of land, labour, capital, machinery, seeds, fertilizers, and other resources. Effective management helps farmers reduce unnecessary costs, improve productivity, and achieve better business results.",
          keyTerms: [
            "Farm management: Organizing and controlling farm activities.",
            "Planning: Deciding what should be done and how.",
            "Organization: Arranging resources and activities.",
            "Productivity: The amount of output obtained from available resources."
          ],
          example: "A farmer plans the planting season, estimates expenses, organizes workers, and monitors crop production.",
          activity: "Explain five responsibilities of a farm manager.",
          questions: [
            {
              question: "What is farm management?",
              answer: "It is the planning, organization, direction, and control of farm activities."
            },
            {
              question: "What is the main purpose of farm management?",
              answer: "To use farm resources effectively and achieve production and business goals."
            }
          ]
        },

        {
          title: "Lesson 2: Farm Planning and Organization",
          explanation: "Farm planning involves setting objectives and deciding the activities required to achieve them. A farm plan may include the type of enterprise, land requirements, production methods, expected expenses, labour needs, and marketing arrangements. Farm organization involves assigning responsibilities and arranging resources so that activities can be completed efficiently. Good planning considers available resources, weather, market conditions, and possible challenges.",
          keyTerms: [
            "Farm plan: A document or arrangement describing farm activities and objectives.",
            "Objective: A result a farmer intends to achieve.",
            "Enterprise: A particular agricultural business activity.",
            "Organization: Arranging people and resources to complete tasks."
          ],
          example: "A farmer prepares a seasonal plan showing when to prepare land, plant crops, employ workers, and sell harvested products.",
          activity: "Prepare a simple plan for a small maize farm.",
          questions: [
            {
              question: "What is farm planning?",
              answer: "It is deciding in advance the objectives and activities of a farm."
            },
            {
              question: "Why is farm organization important?",
              answer: "It helps arrange resources and responsibilities effectively."
            }
          ]
        },

        {
          title: "Lesson 3: Farm Resources and Decision-Making",
          explanation: "Farm resources include land, labour, capital, machinery, water, information, and management skills. Since these resources are often limited, farmers must decide how to use them. Decision-making involves identifying a problem, considering available alternatives, comparing costs and benefits, and selecting a suitable option. Good decisions should be based on reliable information and realistic farm objectives.",
          keyTerms: [
            "Resources: Inputs used in farm production.",
            "Alternative: Another possible choice or solution.",
            "Opportunity cost: The value of the next best alternative given up.",
            "Decision-making: Selecting an option after considering available information."
          ],
          example: "A farmer with limited land compares the possible returns from growing maize and beans before choosing a production plan.",
          activity: "Identify three farm resources and explain how a farmer can use each one effectively.",
          questions: [
            {
              question: "What is opportunity cost?",
              answer: "The value of the next best alternative given up when a choice is made."
            },
            {
              question: "Why is decision-making important in farming?",
              answer: "It helps farmers choose suitable ways to use limited resources."
            }
          ]
        },

        {
          title: "Lesson 4: Farm Labour and Supervision",
          explanation: "Farm labour refers to the human effort used to carry out agricultural activities. Labour may be family-based, hired, permanent, or seasonal. Farm supervision involves assigning duties, explaining responsibilities, monitoring performance, and ensuring that workers operate in a safe and organized environment. Fair treatment, clear communication, and suitable working conditions support effective farm operations.",
          keyTerms: [
            "Labour: Human effort used in production.",
            "Permanent worker: A person employed on an ongoing basis.",
            "Seasonal worker: A person employed during a particular period.",
            "Supervision: Monitoring and guiding work activities."
          ],
          example: "A farm manager assigns workers to planting, irrigation, harvesting, and packaging activities.",
          activity: "Explain four responsibilities of a farm supervisor.",
          questions: [
            {
              question: "What is farm labour?",
              answer: "Human effort used to perform agricultural activities."
            },
            {
              question: "Why is supervision important?",
              answer: "It helps ensure that tasks are completed properly and safely."
            }
          ]
        },

        {
          title: "Lesson 5: Farm Budgeting and Financial Management",
          explanation: "Financial management involves planning and controlling the money used in a farm business. A farm budget estimates expected income and expenses. Farmers should monitor production costs, sales revenue, cash flow, savings, and financial obligations. Financial records help identify whether a farm is operating profitably and where costs can be managed more effectively.",
          keyTerms: [
            "Budget: An estimate of expected income and expenses.",
            "Cash flow: Money moving into and out of a business.",
            "Revenue: Income received from sales.",
            "Profit: The amount remaining after total costs are deducted from revenue."
          ],
          example: "A poultry farmer prepares a monthly budget for feed, labour, transport, and expected egg sales.",
          activity: "Create a simple budget for a small agricultural business with at least four expense items.",
          questions: [
            {
              question: "What is financial management?",
              answer: "The planning, organization, and control of business finances."
            },
            {
              question: "Why should farmers prepare budgets?",
              answer: "To estimate expenses, plan income, and manage financial resources."
            }
          ]
        },

        {
          title: "Lesson 6: Farm Records and Information Management",
          explanation: "Farm records are organized documents containing information about farm activities and performance. Important records include production records, sales records, purchase records, labour records, inventory records, and financial statements. Accurate records help farmers compare performance over time, calculate costs, plan future activities, and provide reliable information when seeking finance or business partnerships.",
          keyTerms: [
            "Farm records: Written or digital information about farm activities.",
            "Inventory: A list of available supplies and assets.",
            "Sales record: Information about products sold and money received.",
            "Financial statement: A report showing relevant financial information."
          ],
          example: "A farmer records the quantity of seeds purchased, money spent, harvest obtained, and sales received.",
          activity: "Design a simple farm sales record showing date, product, quantity, price, and total income.",
          questions: [
            {
              question: "What are farm records?",
              answer: "Organized information about farm activities, resources, and performance."
            },
            {
              question: "Mention three types of farm records.",
              answer: "Production records, sales records, and financial records."
            }
          ]
        },

        {
          title: "Lesson 7: Farm Risk Management",
          explanation: "Farm businesses face risks that can affect production and income. These include drought, floods, pests, diseases, changing market prices, theft, and equipment failure. Risk management involves identifying possible problems, estimating their effects, and choosing ways to reduce their impact. Measures may include crop diversification, suitable storage, insurance where available, preventive maintenance, savings, and reliable market information.",
          keyTerms: [
            "Risk: The possibility of an event causing loss or uncertainty.",
            "Risk management: Identifying and reducing possible losses.",
            "Diversification: Using different enterprises or products to reduce dependence on one source.",
            "Insurance: Financial protection against specified risks under an agreement."
          ],
          example: "A farmer who grows more than one crop may reduce dependence on the income from a single crop.",
          activity: "Identify five risks facing farmers and suggest a suitable way to manage each one.",
          questions: [
            {
              question: "What is farm risk management?",
              answer: "The process of identifying and reducing risks that may affect farm activities."
            },
            {
              question: "What is diversification?",
              answer: "Using different enterprises or products to reduce dependence on one source."
            }
          ]
        },

        {
          title: "Lesson 8: Farm Evaluation and Performance",
          explanation: "Farm evaluation is the process of examining how well a farm is achieving its objectives. Farmers can assess production levels, product quality, costs, revenue, profit, resource use, and customer satisfaction. Evaluation helps identify strengths, weaknesses, and areas requiring improvement. A farm manager can use evaluation results to improve future plans and make better decisions.",
          keyTerms: [
            "Evaluation: Assessing performance against objectives.",
            "Efficiency: Achieving results while making good use of resources.",
            "Performance indicator: A measure used to assess progress.",
            "Improvement: Making changes to achieve better results."
          ],
          example: "A farmer compares this year's production costs and harvest with last year's results to identify areas for improvement.",
          activity: "Suggest five indicators that can be used to evaluate a farm business.",
          questions: [
            {
              question: "What is farm evaluation?",
              answer: "The assessment of how well a farm is achieving its objectives."
            },
            {
              question: "Mention three farm performance indicators.",
              answer: "Production volume, total costs, and profit."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "Define farm management.",
          answer: "The planning, organization, direction, and control of farm activities."
        },
        {
          question: "Mention four activities involved in farm planning.",
          answer: "Setting objectives, estimating costs, organizing resources, and scheduling activities."
        },
        {
          question: "What is opportunity cost?",
          answer: "The value of the next best alternative given up."
        },
        {
          question: "Define farm labour.",
          answer: "Human effort used in agricultural production."
        },
        {
          question: "Why is farm budgeting important?",
          answer: "It helps farmers estimate income and expenses and plan financial resources."
        },
        {
          question: "Mention four types of farm records.",
          answer: "Production, sales, purchase, and labour records."
        },
        {
          question: "What is risk management?",
          answer: "Identifying and reducing possible risks that may affect a farm."
        },
        {
          question: "Mention three risks facing farmers.",
          answer: "Drought, pests, and changing market prices."
        },
        {
          question: "What is farm evaluation?",
          answer: "Assessing the performance of a farm against its objectives."
        },
        {
          question: "Mention four indicators of farm performance.",
          answer: "Production volume, product quality, costs, and profit."
        }
      ],

      summary: "Farm management helps agricultural businesses use resources effectively and achieve their objectives. It covers planning, organization, decision-making, labour supervision, financial management, record keeping, risk management, and performance evaluation. Good farm management supports productivity, business stability, and long-term agricultural development."
    }

  "Nursing": [
    {
      id: "introduction-to-nursing",
      title: "Introduction to Nursing",
      faculty: "Nursing",
      level: "Beginner",
      duration: "6 Lessons",

      description: "This course introduces students to nursing as a healthcare profession. It explains the history, roles, responsibilities, ethics, communication, patient dignity, teamwork, and importance of professional nursing education.",

      objectives: [
        "Define nursing and explain its importance.",
        "Understand the historical development of nursing.",
        "Identify the roles and responsibilities of nurses.",
        "Understand basic nursing values and professional ethics.",
        "Explain the importance of communication in healthcare.",
        "Understand patient dignity, privacy, and teamwork."
      ],

      lessons: [
        {
          title: "Lesson 1: Meaning and Importance of Nursing",
          explanation: "Nursing is a healthcare profession concerned with promoting health, preventing illness, supporting recovery, and helping individuals, families, and communities maintain wellbeing. Nurses work with other healthcare professionals to provide safe and respectful care. Nursing combines scientific knowledge, practical skills, communication, compassion, and professional responsibility. Nursing education prepares individuals to understand human health and provide care within their approved professional scope.",
          keyTerms: [
            "Nursing: A profession focused on health promotion and patient care.",
            "Healthcare: Services provided to maintain or improve health.",
            "Wellbeing: A person's overall physical, mental, and social condition.",
            "Patient: A person receiving healthcare services."
          ],
          example: "A nurse may support a patient by explaining healthcare information, monitoring their general condition, and communicating concerns to the appropriate healthcare team.",
          activity: "Write five reasons nursing is important to society.",
          questions: [
            {
              question: "What is nursing?",
              answer: "A healthcare profession concerned with promoting health, preventing illness, and supporting patient care."
            },
            {
              question: "Mention two aims of nursing.",
              answer: "Promoting health and supporting recovery."
            }
          ]
        },

        {
          title: "Lesson 2: History and Development of Nursing",
          explanation: "Nursing has developed from traditional caregiving practices into a recognized professional healthcare discipline. Historically, families and communities cared for sick people. Over time, organized hospitals, education, scientific research, and professional standards improved nursing practice. Florence Nightingale is widely recognized for her contribution to modern nursing through improvements in sanitation, hospital conditions, observation, and nursing education. Today, nurses work in hospitals, clinics, schools, communities, research institutions, and other healthcare settings.",
          keyTerms: [
            "History: The study of events and developments in the past.",
            "Professional nursing: Nursing guided by education, standards, and ethical responsibilities.",
            "Florence Nightingale: A major historical figure in modern nursing.",
            "Nursing education: Formal learning that prepares people for nursing practice."
          ],
          example: "Modern nursing education includes scientific subjects, supervised clinical learning, professional ethics, and patient communication.",
          activity: "Write a short note about Florence Nightingale and her contribution to nursing.",
          questions: [
            {
              question: "Who is widely recognized as a founder of modern nursing?",
              answer: "Florence Nightingale."
            },
            {
              question: "Mention two developments that improved nursing.",
              answer: "Formal nursing education and improved hospital standards."
            }
          ]
        },

        {
          title: "Lesson 3: Roles and Responsibilities of Nurses",
          explanation: "Nurses perform several important roles within healthcare systems. These include providing care within their professional scope, educating patients, supporting health promotion, communicating with healthcare teams, maintaining accurate records, protecting patient dignity, and advocating for patient needs. Nurses must recognize the limits of their training and refer concerns to appropriately qualified professionals. Their responsibilities depend on their education, registration, workplace policies, and applicable laws.",
          keyTerms: [
            "Patient advocacy: Supporting and protecting a patient's rights and interests.",
            "Health education: Providing information that supports healthy decisions.",
            "Healthcare team: Professionals working together to support patient care.",
            "Professional scope: Activities a qualified professional is authorized and competent to perform."
          ],
          example: "A nurse explains a patient's care plan in understandable language and communicates unanswered questions to the responsible healthcare professional.",
          activity: "Identify six roles performed by nurses in healthcare settings.",
          questions: [
            {
              question: "What is patient advocacy?",
              answer: "Supporting and protecting a patient's rights and interests."
            },
            {
              question: "Why must nurses understand their professional scope?",
              answer: "To provide safe care and avoid performing duties beyond their authorization or competence."
            }
          ]
        },

        {
          title: "Lesson 4: Nursing Ethics and Professional Values",
          explanation: "Nursing ethics refers to moral principles that guide professional behaviour. Important values include respect, honesty, responsibility, fairness, confidentiality, compassion, and accountability. Nurses should respect patient choices, protect private information, treat people fairly, and communicate truthfully. Ethical decisions should follow professional standards, workplace policies, and applicable laws.",
          keyTerms: [
            "Ethics: Principles that guide right and responsible behaviour.",
            "Confidentiality: Protecting private patient information.",
            "Accountability: Taking responsibility for professional actions.",
            "Respect: Recognizing the dignity and rights of others."
          ],
          example: "A nurse protects a patient's private information and shares it only with authorized people for legitimate care-related reasons.",
          activity: "Explain five ethical values that are important in nursing.",
          questions: [
            {
              question: "What is confidentiality?",
              answer: "The responsibility to protect private information."
            },
            {
              question: "Mention three nursing ethical values.",
              answer: "Respect, honesty, and accountability."
            }
          ]
        },

        {
          title: "Lesson 5: Communication and Teamwork in Nursing",
          explanation: "Effective communication is essential in healthcare because it helps professionals understand patient needs and share important information accurately. Communication may be verbal, written, or non-verbal. Nurses should listen carefully, speak clearly, ask appropriate questions, and use respectful language. Teamwork involves cooperation between nurses, doctors, pharmacists, laboratory professionals, and other healthcare workers. Good communication reduces misunderstandings and supports continuity of care.",
          keyTerms: [
            "Communication: Sharing and receiving information.",
            "Active listening: Giving careful attention to what another person says.",
            "Teamwork: Working together toward a shared objective.",
            "Non-verbal communication: Communication through gestures, facial expressions, and body language."
          ],
          example: "A nurse communicates an important change in a patient's condition to the appropriate member of the healthcare team.",
          activity: "Describe four qualities of effective communication in nursing.",
          questions: [
            {
              question: "Why is communication important in nursing?",
              answer: "It supports accurate information sharing and safe patient care."
            },
            {
              question: "What is teamwork?",
              answer: "Working together with others to achieve a shared objective."
            }
          ]
        },

        {
          title: "Lesson 6: Patient Dignity, Rights, and Safety",
          explanation: "Every patient deserves respectful treatment regardless of age, background, financial condition, or personal circumstances. Patient dignity means recognizing each person's value and treating them with respect. Patient rights include privacy, appropriate information, respectful communication, and participation in decisions about their care. Safety involves reducing avoidable risks, following professional procedures, maintaining a clean environment, and reporting concerns to qualified staff. Practical patient-care activities must be learned through approved training and supervised clinical education.",
          keyTerms: [
            "Patient dignity: Respecting the value and humanity of every patient.",
            "Patient rights: Protections and entitlements of people receiving healthcare.",
            "Patient safety: Actions that reduce avoidable harm in healthcare.",
            "Informed consent: A voluntary decision made after receiving appropriate information."
          ],
          example: "A healthcare professional explains a proposed procedure and respects the patient's right to ask questions before making a decision.",
          activity: "List five rights or protections that patients should receive in healthcare settings.",
          questions: [
            {
              question: "What is patient dignity?",
              answer: "Recognizing and respecting the value and humanity of every patient."
            },
            {
              question: "What is informed consent?",
              answer: "A voluntary decision made after receiving appropriate information."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "Define nursing.",
          answer: "A healthcare profession concerned with promoting health, preventing illness, and supporting patient care."
        },
        {
          question: "Who is Florence Nightingale?",
          answer: "A major historical figure widely recognized for her contribution to modern nursing."
        },
        {
          question: "Mention four roles of nurses.",
          answer: "Providing care, health education, patient advocacy, and communication with healthcare teams."
        },
        {
          question: "What is professional scope?",
          answer: "The activities a professional is authorized and competent to perform."
        },
        {
          question: "Define nursing ethics.",
          answer: "Moral principles that guide professional nursing behaviour."
        },
        {
          question: "What is confidentiality?",
          answer: "Protecting private patient information."
        },
        {
          question: "Mention three forms of communication.",
          answer: "Verbal, written, and non-verbal communication."
        },
        {
          question: "Why is teamwork important in healthcare?",
          answer: "It helps healthcare professionals cooperate and coordinate patient care."
        },
        {
          question: "What is patient dignity?",
          answer: "Respecting the value and humanity of every patient."
        },
        {
          question: "Explain informed consent.",
          answer: "A voluntary decision made after receiving appropriate information."
        }
      ],

      summary: "Nursing is an important healthcare profession that promotes health, prevents illness, and supports individuals and communities. Professional nursing depends on education, ethical behaviour, communication, teamwork, patient dignity, confidentiality, and accountability. Practical nursing responsibilities require approved professional education and supervised clinical training."
    },

    {
      id: "human-anatomy",
      title: "Human Anatomy",
      faculty: "Nursing",
      level: "Beginner",
      duration: "9 Lessons",

      description: "This course introduces students to the structure and organization of the human body. It explains cells, tissues, organs, body systems, and how different anatomical structures are arranged. It provides foundational knowledge for understanding human health and nursing education.",

      objectives: [
        "Define human anatomy and explain its importance.",
        "Understand the levels of organization in the human body.",
        "Identify the major types of human tissues.",
        "Understand the skeletal and muscular systems.",
        "Identify the major organs of the body.",
        "Understand the cardiovascular and respiratory systems.",
        "Learn about the digestive and urinary systems.",
        "Understand the nervous and endocrine systems.",
        "Explain how body systems work together."
      ],

      lessons: [
        {
          title: "Lesson 1: Introduction to Human Anatomy",
          explanation: "Human anatomy is the scientific study of the structures of the human body and the relationships between them. It examines body parts from the smallest structures to large organs and systems. Anatomy is important in nursing because understanding body structures helps students understand health information, communicate with healthcare professionals, and study how diseases may affect the body.",
          keyTerms: [
            "Anatomy: The study of body structures.",
            "Organ: A body structure made of different tissues that performs specific functions.",
            "Body system: A group of organs working together.",
            "Structure: The arrangement and organization of body parts."
          ],
          example: "The heart is an organ that forms part of the cardiovascular system.",
          activity: "Write down ten organs found in the human body.",
          questions: [
            {
              question: "What is human anatomy?",
              answer: "The scientific study of the structures of the human body."
            },
            {
              question: "What is an organ?",
              answer: "A body structure made of different tissues that performs specific functions."
            }
          ]
        },

        {
          title: "Lesson 2: Cells and Tissues",
          explanation: "The cell is the basic structural and functional unit of the human body. The human body contains many specialized cells with different functions. Similar cells work together to form tissues. The four major types of human tissues are epithelial, connective, muscle, and nervous tissue. These tissues combine to form organs.",
          keyTerms: [
            "Cell: The basic structural and functional unit of life.",
            "Tissue: A group of similar cells performing related functions.",
            "Epithelial tissue: Tissue that covers surfaces and lines body structures.",
            "Connective tissue: Tissue that supports, connects, or protects other structures.",
            "Muscle tissue: Tissue specialized for contraction.",
            "Nervous tissue: Tissue involved in receiving and transmitting signals."
          ],
          example: "Muscle tissue forms part of the heart and helps it contract.",
          activity: "Name the four major types of human tissues and describe one function of each.",
          questions: [
            {
              question: "What is the basic unit of the human body?",
              answer: "The cell."
            },
            {
              question: "Mention the four major types of tissue.",
              answer: "Epithelial, connective, muscle, and nervous tissue."
            }
          ]
        },

        {
          title: "Lesson 3: The Skeletal System",
          explanation: "The skeletal system consists of bones, cartilage, joints, and supporting structures. It provides the body with shape and support, protects important organs, assists movement, stores minerals, and contains bone marrow involved in blood cell production. The adult human skeleton is commonly described as having 206 bones, although natural variation can occur.",
          keyTerms: [
            "Skeleton: The framework of bones in the body.",
            "Bone: A hard connective tissue forming part of the skeleton.",
            "Joint: A place where two or more bones meet.",
            "Cartilage: Flexible connective tissue found in several parts of the body.",
            "Bone marrow: Tissue found inside certain bones."
          ],
          example: "The skull protects the brain, while the rib cage helps protect the heart and lungs.",
          activity: "Identify five major bones in the human body and state their general locations.",
          questions: [
            {
              question: "What are the main functions of the skeletal system?",
              answer: "Support, protection, movement assistance, mineral storage, and blood cell production."
            },
            {
              question: "How many bones are commonly found in an adult human skeleton?",
              answer: "Approximately 206 bones."
            }
          ]
        },

        {
          title: "Lesson 4: The Muscular System",
          explanation: "The muscular system consists of muscles that support movement, posture, and other body functions. There are three major types of muscle tissue: skeletal, smooth, and cardiac muscle. Skeletal muscles are generally under voluntary control, smooth muscles work mainly involuntarily in internal organs, and cardiac muscle forms the heart wall. Muscles work with bones and joints to produce movement.",
          keyTerms: [
            "Muscle: Tissue capable of contraction.",
            "Skeletal muscle: Muscle generally attached to bones.",
            "Smooth muscle: Muscle found in many internal organs.",
            "Cardiac muscle: Specialized muscle tissue of the heart.",
            "Posture: The position in which the body is held."
          ],
          example: "Skeletal muscles help a person walk, while cardiac muscle supports the pumping action of the heart.",
          activity: "Compare skeletal, smooth, and cardiac muscles.",
          questions: [
            {
              question: "Mention the three types of muscle tissue.",
              answer: "Skeletal, smooth, and cardiac muscle."
            },
            {
              question: "Which muscle tissue forms the heart wall?",
              answer: "Cardiac muscle."
            }
          ]
        },

        {
          title: "Lesson 5: The Cardiovascular System",
          explanation: "The cardiovascular system consists mainly of the heart, blood, and blood vessels. Its main function is to circulate blood throughout the body. Blood transports oxygen, nutrients, hormones, and other substances while helping remove waste products. The heart acts as a muscular pump. Blood vessels include arteries, veins, and capillaries, each with different structural and functional characteristics.",
          keyTerms: [
            "Cardiovascular system: The system responsible for blood circulation.",
            "Heart: A muscular organ that pumps blood.",
            "Artery: A blood vessel that carries blood away from the heart.",
            "Vein: A blood vessel that carries blood toward the heart.",
            "Capillary: A tiny blood vessel where exchange of substances occurs."
          ],
          example: "The cardiovascular system helps deliver oxygen from the lungs to body tissues.",
          activity: "Draw a simple diagram showing the heart, arteries, veins, and capillaries.",
          questions: [
            {
              question: "What are the main components of the cardiovascular system?",
              answer: "The heart, blood, and blood vessels."
            },
            {
              question: "What is the main function of the heart?",
              answer: "To pump blood through the circulatory system."
            }
          ]
        },

        {
          title: "Lesson 6: The Respiratory System",
          explanation: "The respiratory system is responsible for breathing and the exchange of gases between the body and the environment. Major structures include the nose, pharynx, larynx, trachea, bronchi, and lungs. Oxygen enters the body through the respiratory system, while carbon dioxide is removed. Gas exchange takes place mainly in tiny air sacs called alveoli within the lungs.",
          keyTerms: [
            "Respiration: The processes involved in obtaining and using oxygen and releasing carbon dioxide.",
            "Trachea: The windpipe that carries air toward the lungs.",
            "Bronchi: Major air passages entering the lungs.",
            "Lungs: Main organs of breathing.",
            "Alveoli: Tiny air sacs where gas exchange occurs."
          ],
          example: "Oxygen moves from the alveoli into nearby blood capillaries.",
          activity: "List six structures of the respiratory system in the order air generally passes through them.",
          questions: [
            {
              question: "What is the main function of the respiratory system?",
              answer: "To support breathing and exchange oxygen and carbon dioxide."
            },
            {
              question: "Where does gas exchange mainly occur in the lungs?",
              answer: "In the alveoli."
            }
          ]
        },

        {
          title: "Lesson 7: The Digestive and Urinary Systems",
          explanation: "The digestive system breaks food into smaller substances that the body can absorb and use. Its major organs include the mouth, oesophagus, stomach, small intestine, and large intestine. The liver and pancreas also support digestion. The urinary system helps remove certain waste products and regulate water and electrolyte balance. Its major structures include the kidneys, ureters, urinary bladder, and urethra.",
          keyTerms: [
            "Digestion: The breakdown of food into absorbable substances.",
            "Oesophagus: The tube that carries food from the throat to the stomach.",
            "Small intestine: The main site of nutrient absorption.",
            "Kidney: An organ that filters blood and forms urine.",
            "Urinary bladder: An organ that stores urine temporarily."
          ],
          example: "The small intestine absorbs many nutrients from digested food, while the kidneys help maintain fluid balance.",
          activity: "Draw two simple diagrams showing the major organs of the digestive and urinary systems.",
          questions: [
            {
              question: "What is the main function of the digestive system?",
              answer: "To break down food and absorb nutrients."
            },
            {
              question: "Mention the main organs of the urinary system.",
              answer: "Kidneys, ureters, urinary bladder, and urethra."
            }
          ]
        },

        {
          title: "Lesson 8: The Nervous and Endocrine Systems",
          explanation: "The nervous system coordinates body activities through electrical and chemical signals. It includes the brain, spinal cord, and nerves. The endocrine system consists of glands that release hormones into the bloodstream. Hormones help regulate growth, metabolism, reproduction, and other body processes. Both systems help coordinate and maintain normal body functions.",
          keyTerms: [
            "Nervous system: The system responsible for communication and coordination through nerve signals.",
            "Brain: The main control organ of the nervous system.",
            "Spinal cord: A major pathway connecting the brain with the body.",
            "Endocrine gland: A gland that releases hormones into the bloodstream.",
            "Hormone: A chemical messenger produced by the body."
          ],
          example: "The brain processes information, while the thyroid gland produces hormones involved in regulating metabolism.",
          activity: "Name five endocrine glands and identify one general function associated with each.",
          questions: [
            {
              question: "What are the main parts of the central nervous system?",
              answer: "The brain and spinal cord."
            },
            {
              question: "What is a hormone?",
              answer: "A chemical messenger produced by the body."
            }
          ]
        },

        {
          title: "Lesson 9: Body Organization and Cooperation of Systems",
          explanation: "The human body is organized into levels: cells form tissues, tissues form organs, organs work together in systems, and systems contribute to the whole organism. No body system works completely alone. For example, the respiratory system obtains oxygen, the cardiovascular system transports it, and body cells use it to support their activities. Coordination between systems helps maintain homeostasis, which is the body's ability to maintain a relatively stable internal environment.",
          keyTerms: [
            "Organism: A complete living individual.",
            "Homeostasis: Maintenance of a relatively stable internal environment.",
            "Organ system: A group of organs working together.",
            "Body organization: The arrangement of structures from cells to the whole organism."
          ],
          example: "The respiratory and cardiovascular systems cooperate to supply oxygen to body tissues.",
          activity: "Explain the relationship between cells, tissues, organs, and organ systems.",
          questions: [
            {
              question: "List the levels of organization in the human body.",
              answer: "Cells, tissues, organs, organ systems, and the organism."
            },
            {
              question: "What is homeostasis?",
              answer: "The maintenance of a relatively stable internal environment."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "Define human anatomy.",
          answer: "The scientific study of the structures of the human body."
        },
        {
          question: "What is the basic structural and functional unit of the body?",
          answer: "The cell."
        },
        {
          question: "Mention the four major types of human tissues.",
          answer: "Epithelial, connective, muscle, and nervous tissue."
        },
        {
          question: "State four functions of the skeletal system.",
          answer: "Support, protection, movement assistance, and mineral storage."
        },
        {
          question: "Name the three types of muscle tissue.",
          answer: "Skeletal, smooth, and cardiac muscle."
        },
        {
          question: "What are the three main components of the cardiovascular system?",
          answer: "Heart, blood, and blood vessels."
        },
        {
          question: "Where does gas exchange mainly occur in the lungs?",
          answer: "In the alveoli."
        },
        {
          question: "What is the main function of the digestive system?",
          answer: "To break down food and absorb nutrients."
        },
        {
          question: "What are the main parts of the central nervous system?",
          answer: "The brain and spinal cord."
        },
        {
          question: "Define homeostasis.",
          answer: "The maintenance of a relatively stable internal environment."
        }
      ],

      summary: "Human anatomy provides foundational knowledge about the structures of the human body. It covers cells, tissues, organs, and body systems, including skeletal, muscular, cardiovascular, respiratory, digestive, urinary, nervous, and endocrine systems. Understanding anatomy is essential for further nursing and healthcare education."
    },

    {
      id: "first-aid-education",
      title: "First Aid Education",
      faculty: "Nursing",
      level: "Beginner",
      duration: "8 Lessons",

      description: "This course introduces students to the principles of first aid, emergency awareness, personal safety, emergency communication, and the importance of obtaining professional medical assistance. It provides foundational knowledge for recognizing emergencies and understanding the responsibilities and limits of a first aider.",

      objectives: [
        "Define first aid and explain its importance.",
        "Understand the responsibilities of a first aider.",
        "Recognize common emergency situations.",
        "Understand personal safety and scene assessment.",
        "Learn how to communicate with emergency services.",
        "Understand basic first aid principles for common emergencies.",
        "Recognize the importance of infection prevention.",
        "Understand why practical first aid requires certified training."
      ],

      lessons: [
        {
          title: "Lesson 1: Introduction to First Aid",
          explanation: "First aid is the immediate assistance provided to a person who is injured or suddenly becomes ill before professional medical care is available. Its purposes include preserving life, preventing a condition from becoming worse, and supporting recovery. First aid may be provided by trained individuals, but serious emergencies require prompt assistance from qualified emergency professionals.",
          keyTerms: [
            "First aid: Immediate assistance given before professional medical care.",
            "Emergency: A situation requiring urgent attention.",
            "First aider: A person trained to provide initial assistance.",
            "Recovery: The process of returning toward health."
          ],
          example: "A person who witnesses an accident can contact emergency services and provide relevant information while waiting for professional responders.",
          activity: "Write five situations in which someone may need first aid.",
          questions: [
            {
              question: "What is first aid?",
              answer: "Immediate assistance given to an injured or suddenly ill person before professional care is available."
            },
            {
              question: "State two aims of first aid.",
              answer: "Preserving life and preventing a condition from becoming worse."
            }
          ]
        },

        {
          title: "Lesson 2: Responsibilities of a First Aider",
          explanation: "A first aider should remain calm, consider personal safety, recognize when professional assistance is needed, and communicate clearly. A first aider must work within the limits of their training and should not attempt procedures they are not qualified to perform. Respecting the affected person's privacy and dignity is also important. Emergency instructions from trained responders should be followed.",
          keyTerms: [
            "Responsibility: A duty that a person is expected to perform.",
            "Competence: Having the knowledge and ability required for a task.",
            "Privacy: Protection of personal information.",
            "Professional assistance: Help provided by appropriately qualified personnel."
          ],
          example: "A responsible first aider contacts emergency services instead of attempting an unfamiliar medical procedure.",
          activity: "List six responsibilities of a first aider.",
          questions: [
            {
              question: "Why should a first aider work within their training?",
              answer: "To avoid unsafe actions and protect the affected person."
            },
            {
              question: "Why should a first aider remain calm?",
              answer: "It supports clear thinking and effective communication."
            }
          ]
        },

        {
          title: "Lesson 3: Emergency Recognition and Scene Safety",
          explanation: "Emergency recognition involves identifying situations that may require urgent professional help. Examples include serious accidents, sudden collapse, difficulty breathing, severe allergic reactions, and major injuries. Before approaching an emergency scene, a person should consider possible hazards such as traffic, fire, electricity, or unsafe structures. Personal safety comes first. If the scene is dangerous, stay away and contact emergency responders.",
          keyTerms: [
            "Scene safety: Checking whether an emergency location is safe.",
            "Hazard: Something that may cause injury or danger.",
            "Recognition: Identifying a situation or problem.",
            "Emergency responder: A trained person who responds to emergencies."
          ],
          example: "A witness who sees a road accident should first consider traffic danger and contact emergency services from a safe location.",
          activity: "Identify five hazards that may be present at an accident scene.",
          questions: [
            {
              question: "What is scene safety?",
              answer: "Considering whether an emergency location is safe before approaching."
            },
            {
              question: "What should someone do if an emergency scene is dangerous?",
              answer: "Stay at a safe distance and contact emergency responders."
            }
          ]
        },

        {
          title: "Lesson 4: Emergency Communication",
          explanation: "Clear communication helps emergency responders understand what has happened and what assistance is needed. Important information may include the exact location, the nature of the emergency, the number of people affected, and any visible hazards. The caller should speak clearly, answer questions, avoid guessing, and follow the operator's instructions. Emergency numbers and services may differ by location.",
          keyTerms: [
            "Emergency call: A request for urgent assistance.",
            "Location: The place where an emergency has occurred.",
            "Dispatcher: A person who receives and coordinates emergency calls.",
            "Communication: Sharing information clearly."
          ],
          example: "A caller reports a road accident, gives a clear location, and explains that professional assistance is needed.",
          activity: "Write a short example of the information a person should communicate when reporting an emergency.",
          questions: [
            {
              question: "Mention three important details to provide during an emergency call.",
              answer: "Location, type of emergency, and number of people affected."
            },
            {
              question: "Why should callers avoid guessing?",
              answer: "Accurate information helps responders make appropriate decisions."
            }
          ]
        },

        {
          title: "Lesson 5: Understanding Bleeding and Injuries",
          explanation: "Bleeding and injuries can occur following accidents, falls, or other incidents. Serious bleeding requires urgent professional medical attention. A person without appropriate training should avoid complicated procedures and follow emergency dispatcher instructions. Basic awareness includes recognizing that injuries may be serious even when they are not immediately obvious. Medical assessment is important for significant injuries.",
          keyTerms: [
            "Bleeding: The loss of blood from blood vessels.",
            "Injury: Damage to the body.",
            "Trauma: Physical injury or harm.",
            "Medical assessment: Evaluation by a qualified healthcare professional."
          ],
          example: "A person who witnesses a serious injury should contact emergency services promptly and explain what happened.",
          activity: "Explain why serious injuries require professional medical assessment.",
          questions: [
            {
              question: "What is an injury?",
              answer: "Damage to the body."
            },
            {
              question: "What should a witness do when serious bleeding occurs?",
              answer: "Contact emergency services immediately and follow professional instructions."
            }
          ]
        },

        {
          title: "Lesson 6: Understanding Burns, Fractures, and Sudden Illness",
          explanation: "Burns, suspected fractures, and sudden illnesses require careful attention. Burns may result from heat, chemicals, or electricity. A suspected fracture is an injury involving a possible break in a bone. Sudden illness may include fainting, seizures, breathing difficulties, or severe allergic reactions. The appropriate response depends on the situation and the person's condition. Serious cases require urgent professional assistance, and untrained people should not attempt complex treatment.",
          keyTerms: [
            "Burn: Tissue injury caused by heat, chemicals, electricity, or other sources.",
            "Fracture: A break or crack in a bone.",
            "Sudden illness: An illness that develops unexpectedly.",
            "Seizure: A temporary disturbance of brain activity that may affect movement or awareness."
          ],
          example: "If someone develops severe breathing difficulty, a witness should seek emergency assistance without delay.",
          activity: "List four examples of emergencies that require prompt professional attention.",
          questions: [
            {
              question: "What is a fracture?",
              answer: "A break or crack in a bone."
            },
            {
              question: "What should someone do when a person develops severe breathing difficulty?",
              answer: "Contact emergency services immediately."
            }
          ]
        },

        {
          title: "Lesson 7: Infection Prevention and First Aid Supplies",
          explanation: "Infection prevention is important whenever assistance is provided. First aid supplies may include protective gloves, sterile dressings, bandages, and other approved materials. Supplies should be clean, properly stored, and checked regularly. People should avoid unnecessary contact with blood and body fluids and follow appropriate hygiene guidance. Practical training is necessary to understand the safe use of first aid equipment.",
          keyTerms: [
            "Infection: The invasion and multiplication of harmful microorganisms in the body.",
            "Hygiene: Practices that maintain cleanliness and health.",
            "Sterile: Free from viable microorganisms.",
            "First aid kit: A collection of supplies used for initial emergency assistance."
          ],
          example: "A workplace maintains a clearly identified first aid kit and checks its contents regularly.",
          activity: "List six common items that may be found in a properly maintained first aid kit.",
          questions: [
            {
              question: "Why is infection prevention important in first aid?",
              answer: "It reduces the risk of spreading infection."
            },
            {
              question: "Mention three items found in a first aid kit.",
              answer: "Protective gloves, sterile dressings, and bandages."
            }
          ]
        },

        {
          title: "Lesson 8: First Aid Training, Ethics, and Emergency Preparedness",
          explanation: "First aid education should include approved theoretical learning and supervised practical training. Certified training helps individuals develop the competence needed to respond appropriately to emergencies. Ethical responsibilities include respecting privacy, treating people with dignity, obtaining consent when appropriate, and recognizing personal limitations. Emergency preparedness involves knowing how to contact local emergency services and understanding workplace or community emergency arrangements.",
          keyTerms: [
            "Certification: Formal recognition that required training has been completed.",
            "Preparedness: Being ready to respond to possible emergencies.",
            "Consent: Permission given voluntarily.",
            "Ethical responsibility: A duty to act according to accepted moral principles."
          ],
          example: "A school organizes certified first aid training and ensures staff know how to contact emergency services.",
          activity: "Prepare a short emergency preparedness plan for a school or community.",
          questions: [
            {
              question: "Why is practical first aid training important?",
              answer: "It develops the skills and competence needed for safe emergency assistance."
            },
            {
              question: "Mention two ethical responsibilities of a first aider.",
              answer: "Respecting privacy and treating people with dignity."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "Define first aid.",
          answer: "Immediate assistance given to an injured or suddenly ill person before professional care is available."
        },
        {
          question: "Mention three aims of first aid.",
          answer: "Preserving life, preventing worsening, and supporting recovery."
        },
        {
          question: "Why should a first aider consider personal safety?",
          answer: "To avoid becoming another victim and to prevent further danger."
        },
        {
          question: "Mention four details to provide during an emergency call.",
          answer: "Location, type of emergency, number of people affected, and visible hazards."
        },
        {
          question: "What is a fracture?",
          answer: "A break or crack in a bone."
        },
        {
          question: "Mention three examples of serious emergencies.",
          answer: "Severe bleeding, difficulty breathing, and major accidents."
        },
        {
          question: "Why is infection prevention important?",
          answer: "It reduces the risk of spreading infection."
        },
        {
          question: "Mention four items found in a first aid kit.",
          answer: "Protective gloves, sterile dressings, bandages, and other approved supplies."
        },
        {
          question: "Why is certified practical training important?",
          answer: "It develops the competence required for safe first aid practice."
        },
        {
          question: "What is emergency preparedness?",
          answer: "Being ready to respond to possible emergency situations."
        }
      ],

      summary: "First aid education develops awareness of emergency situations, personal safety, emergency communication, infection prevention, and the importance of professional medical assistance. Safe first aid practice requires appropriate training, ethical responsibility, and recognition of personal limitations."
    },

    {
      id: "community-health",
      title: "Community Health",
      faculty: "Nursing",
      level: "Beginner",
      duration: "8 Lessons",

      description: "This course introduces students to community health and the factors that influence the wellbeing of individuals and populations. It covers health promotion, disease prevention, sanitation, nutrition, immunization awareness, environmental health, health education, and the role of healthcare professionals in community development.",

      objectives: [
        "Define community health and explain its importance.",
        "Understand the major determinants of community health.",
        "Explain the importance of health promotion.",
        "Understand disease prevention and public health awareness.",
        "Identify the importance of sanitation and safe water.",
        "Understand basic community nutrition education.",
        "Explain the importance of immunization awareness.",
        "Understand the roles of healthcare professionals in communities."
      ],

      lessons: [
        {
          title: "Lesson 1: Introduction to Community Health",
          explanation: "Community health focuses on protecting and improving the health of people living in a particular community. It considers the health needs of individuals, families, and groups. Community health activities include health education, disease prevention, sanitation improvement, nutrition awareness, and access to healthcare services. Its main purpose is to improve the overall wellbeing of the population.",
          keyTerms: [
            "Community: A group of people living or working in a shared area.",
            "Community health: The health and wellbeing of people in a community.",
            "Population: The people living in a particular area.",
            "Health promotion: Activities that help people improve their health."
          ],
          example: "A community health campaign may educate residents about clean water, hygiene, and disease prevention.",
          activity: "Explain five reasons community health is important.",
          questions: [
            {
              question: "What is community health?",
              answer: "The protection and improvement of the health of people living in a community."
            },
            {
              question: "Mention three community health activities.",
              answer: "Health education, disease prevention, and sanitation improvement."
            }
          ]
        },

        {
          title: "Lesson 2: Determinants of Community Health",
          explanation: "The health of a community is influenced by many factors called determinants of health. These include income, education, housing, employment, food availability, clean water, sanitation, environmental conditions, access to healthcare, and social relationships. People's lifestyles and living conditions can influence their risk of illness and their ability to maintain good health. Understanding these factors helps communities identify health priorities.",
          keyTerms: [
            "Determinants of health: Conditions that influence people's health.",
            "Socioeconomic factors: Social and economic conditions affecting individuals.",
            "Living conditions: The environment and circumstances in which people live.",
            "Healthcare access: The ability to obtain appropriate healthcare services."
          ],
          example: "A community without reliable clean water may face greater challenges in preventing water-related illnesses.",
          activity: "Identify six factors that can influence the health of a community.",
          questions: [
            {
              question: "What are determinants of health?",
              answer: "Conditions and factors that influence people's health."
            },
            {
              question: "Mention four determinants of community health.",
              answer: "Education, income, housing, and access to clean water."
            }
          ]
        },

        {
          title: "Lesson 3: Health Promotion and Health Education",
          explanation: "Health promotion involves helping people gain greater control over factors that affect their health. Health education provides information that supports informed and healthy decisions. Community health education may cover personal hygiene, nutrition, physical activity, reproductive health information, prevention of infectious diseases, and the importance of seeking qualified healthcare. Information should be accurate, understandable, respectful, and appropriate for the community.",
          keyTerms: [
            "Health promotion: Supporting people to improve their health.",
            "Health education: Sharing reliable information about health.",
            "Awareness campaign: An organized effort to inform the public.",
            "Healthy behaviour: Actions that support health and wellbeing."
          ],
          example: "A health educator explains the importance of hand hygiene and safe drinking water to community members.",
          activity: "Prepare a short health education message about personal hygiene.",
          questions: [
            {
              question: "What is health promotion?",
              answer: "Helping people gain greater control over factors that affect their health."
            },
            {
              question: "Why is health education important?",
              answer: "It provides information that helps people make informed health decisions."
            }
          ]
        },

        {
          title: "Lesson 4: Environmental Health and Sanitation",
          explanation: "Environmental health examines how surroundings influence human health. Important areas include clean water, proper waste disposal, food hygiene, drainage, air quality, and safe housing. Poor sanitation can contribute to the spread of disease and create unhealthy living conditions. Community participation, environmental education, and reliable sanitation services help maintain healthier surroundings.",
          keyTerms: [
            "Environmental health: The study and management of environmental factors affecting health.",
            "Sanitation: Conditions and practices that promote cleanliness and public health.",
            "Waste management: The collection and safe handling of waste.",
            "Water quality: The suitability of water for a particular use."
          ],
          example: "A community that maintains proper drainage and safe waste disposal can reduce environmental health risks.",
          activity: "Identify five environmental health problems that may affect a community.",
          questions: [
            {
              question: "What is sanitation?",
              answer: "Conditions and practices that promote cleanliness and public health."
            },
            {
              question: "Mention three areas of environmental health.",
              answer: "Clean water, waste management, and food hygiene."
            }
          ]
        },

        {
          title: "Lesson 5: Community Nutrition and Food Security",
          explanation: "Community nutrition focuses on the nutritional wellbeing of people within a population. Good nutrition supports growth, development, immunity, and general health. Food security exists when people have reliable access to sufficient, safe, and nutritious food. Community nutrition programmes may provide education about balanced diets, food hygiene, breastfeeding information, and the importance of diverse foods. Nutritional needs vary according to age, health, and other individual circumstances.",
          keyTerms: [
            "Nutrition: The process of obtaining and using nutrients.",
            "Food security: Reliable access to sufficient and nutritious food.",
            "Balanced diet: A diet containing suitable amounts of different nutrients.",
            "Malnutrition: Poor nutrition caused by insufficient, excessive, or imbalanced nutrient intake."
          ],
          example: "A community programme teaches families about the nutritional value of locally available foods.",
          activity: "List five locally available foods and identify the nutrients they may provide.",
          questions: [
            {
              question: "What is food security?",
              answer: "Reliable access to sufficient, safe, and nutritious food."
            },
            {
              question: "What is malnutrition?",
              answer: "Poor nutrition caused by insufficient, excessive, or imbalanced nutrient intake."
            }
          ]
        },

        {
          title: "Lesson 6: Immunization and Disease Prevention",
          explanation: "Immunization is an important public health measure that helps protect people against certain infectious diseases. Vaccines prepare the immune system to recognize and respond to specific disease-causing organisms. Disease prevention also includes hygiene, safe water, appropriate sanitation, health education, and access to qualified healthcare. Immunization schedules and eligibility should follow current guidance from recognized health authorities.",
          keyTerms: [
            "Immunization: The process of becoming protected against a disease, often through vaccination.",
            "Vaccine: A biological preparation that helps the immune system develop protection.",
            "Infectious disease: An illness caused by an infectious agent.",
            "Prevention: Actions taken to reduce the likelihood of illness."
          ],
          example: "A community health campaign may provide information about routine childhood immunization services.",
          activity: "Explain four ways communities can support disease prevention.",
          questions: [
            {
              question: "What is immunization?",
              answer: "The process of becoming protected against a disease, often through vaccination."
            },
            {
              question: "Mention three disease prevention measures.",
              answer: "Immunization, hygiene, and safe water."
            }
          ]
        },

        {
          title: "Lesson 7: Common Community Health Challenges",
          explanation: "Communities may experience health challenges such as malaria, respiratory infections, diarrhoeal diseases, malnutrition, maternal health complications, and limited access to healthcare. The nature of these challenges differs according to environmental, economic, and social conditions. Community health programmes help identify local needs, provide accurate information, support prevention, and connect people with appropriate healthcare services.",
          keyTerms: [
            "Health challenge: A condition or problem affecting community wellbeing.",
            "Maternal health: The health of women during pregnancy, childbirth, and the postnatal period.",
            "Disease burden: The overall impact of illness within a population.",
            "Healthcare service: A service intended to maintain or improve health."
          ],
          example: "A community may organize malaria awareness activities and encourage residents to seek appropriate healthcare.",
          activity: "Identify five health challenges affecting communities and discuss possible prevention strategies.",
          questions: [
            {
              question: "Mention three community health challenges.",
              answer: "Malaria, malnutrition, and diarrhoeal diseases."
            },
            {
              question: "Why is community health education important?",
              answer: "It helps people understand health risks and make informed decisions."
            }
          ]
        },

        {
          title: "Lesson 8: Community Health Workers and Community Participation",
          explanation: "Community health workers and other qualified healthcare professionals support health education, prevention programmes, community outreach, and connections between residents and health facilities. Their duties depend on their training, authorization, and local regulations. Community participation is important because residents understand many of the needs and challenges affecting their area. Cooperation between communities and healthcare services can improve health programmes and access to care.",
          keyTerms: [
            "Community health worker: A trained worker who supports designated community health activities.",
            "Outreach: Health services or education delivered beyond a healthcare facility.",
            "Participation: Taking part in an activity or decision.",
            "Referral: Directing a person to an appropriate healthcare professional or service."
          ],
          example: "Community representatives work with health professionals to organize an awareness programme about safe water.",
          activity: "Explain five ways community members can contribute to better community health.",
          questions: [
            {
              question: "What is community participation?",
              answer: "The involvement of community members in activities and decisions affecting their community."
            },
            {
              question: "What is a referral?",
              answer: "Directing a person to an appropriate healthcare professional or service."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "Define community health.",
          answer: "The protection and improvement of the health of people living in a community."
        },
        {
          question: "Mention four determinants of health.",
          answer: "Education, income, housing, and access to healthcare."
        },
        {
          question: "What is health promotion?",
          answer: "Helping people gain greater control over factors that affect their health."
        },
        {
          question: "Define sanitation.",
          answer: "Conditions and practices that promote cleanliness and public health."
        },
        {
          question: "What is food security?",
          answer: "Reliable access to sufficient, safe, and nutritious food."
        },
        {
          question: "Define malnutrition.",
          answer: "Poor nutrition caused by insufficient, excessive, or imbalanced nutrient intake."
        },
        {
          question: "What is immunization?",
          answer: "The process of becoming protected against a disease, often through vaccination."
        },
        {
          question: "Mention four community health challenges.",
          answer: "Malaria, respiratory infections, diarrhoeal diseases, and malnutrition."
        },
        {
          question: "What is community participation?",
          answer: "The involvement of community members in activities and decisions affecting their community."
        },
        {
          question: "Explain the importance of health education.",
          answer: "It helps people understand health issues and make informed decisions."
        }
      ],

      summary: "Community health focuses on improving the wellbeing of populations through health promotion, disease prevention, sanitation, nutrition education, immunization awareness, and community participation. Healthcare professionals and community members work together to identify health needs and improve access to appropriate services."
    },

    {
      id: "basic-patient-care",
      title: "Basic Patient Care",
      faculty: "Nursing",
      level: "Beginner",
      duration: "8 Lessons",

      description: "This course introduces students to the principles of basic patient care. It explores patient dignity, communication, personal hygiene, nutrition awareness, comfort, infection prevention, patient safety, documentation, and teamwork. It is an educational introduction and does not qualify students to provide independent clinical care.",

      objectives: [
        "Understand the meaning and principles of patient care.",
        "Explain the importance of dignity and respect.",
        "Understand effective communication with patients.",
        "Identify basic personal hygiene needs.",
        "Understand the importance of nutrition and hydration.",
        "Explain infection prevention principles.",
        "Understand patient safety and comfort.",
        "Recognize the importance of documentation and teamwork."
      ],

      lessons: [
        {
          title: "Lesson 1: Introduction to Basic Patient Care",
          explanation: "Patient care refers to the support and services provided to people who need healthcare. Good patient care considers physical, emotional, social, and psychological wellbeing. It should be respectful, safe, compassionate, and appropriate to the patient's needs. Healthcare workers must operate within their professional training, authorization, and institutional guidelines.",
          keyTerms: [
            "Patient: A person receiving healthcare.",
            "Patient care: Support and services provided to someone receiving healthcare.",
            "Compassion: Showing concern and understanding towards others.",
            "Wellbeing: A person's overall state of health and comfort."
          ],
          example: "A healthcare professional listens carefully to a patient's concerns and treats the person respectfully.",
          activity: "Write five qualities of good patient care.",
          questions: [
            {
              question: "What is patient care?",
              answer: "The support and services provided to people who need healthcare."
            },
            {
              question: "Mention three qualities of good patient care.",
              answer: "Respect, safety, and compassion."
            }
          ]
        },

        {
          title: "Lesson 2: Patient Dignity, Rights, and Respect",
          explanation: "Every patient deserves to be treated with dignity and respect regardless of age, background, disability, financial situation, or medical condition. Patient rights include privacy, confidentiality, understandable information, respectful communication, and participation in decisions about their care. Healthcare workers should avoid discrimination and protect personal information according to applicable professional and legal standards.",
          keyTerms: [
            "Dignity: The value and respect every person deserves.",
            "Privacy: Protection of a person's personal space and information.",
            "Confidentiality: Keeping private information appropriately protected.",
            "Patient rights: Standards that protect people receiving healthcare."
          ],
          example: "A healthcare worker discusses a patient's personal information only with authorized people involved in their care.",
          activity: "Explain five ways healthcare workers can respect patient dignity.",
          questions: [
            {
              question: "What is patient dignity?",
              answer: "Recognizing and respecting the value of every patient."
            },
            {
              question: "What is confidentiality?",
              answer: "Keeping private information appropriately protected."
            }
          ]
        },

        {
          title: "Lesson 3: Communication and Listening Skills",
          explanation: "Communication is essential for understanding patients' concerns and sharing healthcare information. Effective communication involves listening carefully, speaking clearly, asking appropriate questions, and using language the patient understands. Non-verbal communication, such as facial expressions and body language, can also influence interactions. Healthcare workers should communicate respectfully and seek language support when needed.",
          keyTerms: [
            "Communication: The exchange of information between people.",
            "Active listening: Paying careful attention to what another person says.",
            "Non-verbal communication: Communication through actions and expressions.",
            "Empathy: Understanding another person's feelings and experiences."
          ],
          example: "A healthcare worker allows a patient to explain a concern without unnecessary interruption.",
          activity: "Write a short example of respectful communication between a patient and a healthcare worker.",
          questions: [
            {
              question: "What is active listening?",
              answer: "Paying careful attention to what another person says."
            },
            {
              question: "Why is communication important in patient care?",
              answer: "It helps healthcare workers understand patients and explain relevant information."
            }
          ]
        },

        {
          title: "Lesson 4: Personal Hygiene and Patient Comfort",
          explanation: "Personal hygiene supports health, comfort, and dignity. It includes cleanliness of the body, oral hygiene, clean clothing, and appropriate environmental cleanliness. Some patients may need assistance because of age, disability, or illness. Such support must be provided by appropriately trained personnel while respecting privacy, consent, cultural preferences, and professional procedures.",
          keyTerms: [
            "Personal hygiene: Practices that maintain individual cleanliness.",
            "Oral hygiene: Practices that maintain cleanliness of the mouth and teeth.",
            "Comfort: A state of physical and emotional ease.",
            "Consent: Voluntary agreement after receiving understandable information."
          ],
          example: "A trained healthcare worker explains a planned hygiene-support activity and respects the patient's preferences.",
          activity: "List six personal hygiene practices that support wellbeing.",
          questions: [
            {
              question: "What is personal hygiene?",
              answer: "Practices that maintain individual cleanliness."
            },
            {
              question: "Why should privacy be respected during personal care?",
              answer: "To protect the patient's dignity and personal rights."
            }
          ]
        },

        {
          title: "Lesson 5: Nutrition and Hydration Awareness",
          explanation: "Nutrition and hydration are important parts of general health and recovery. The body needs nutrients and fluids for normal functions. Patient needs may differ according to age, health conditions, medication, and medical advice. Healthcare workers should respect prescribed dietary requirements and report concerns to qualified professionals rather than independently changing a patient's diet or fluid plan.",
          keyTerms: [
            "Nutrition: The process of obtaining and using nutrients.",
            "Hydration: Having an appropriate amount of water in the body.",
            "Nutrients: Substances in food needed for body functions.",
            "Dietary requirement: A person's specific food-related needs."
          ],
          example: "A healthcare worker communicates a patient's reported difficulty with eating to the appropriate professional.",
          activity: "Explain why nutrition and hydration are important in patient care.",
          questions: [
            {
              question: "What is hydration?",
              answer: "Having an appropriate amount of water in the body."
            },
            {
              question: "Why should dietary instructions be followed?",
              answer: "Because individual patients may have specific nutritional and medical needs."
            }
          ]
        },

        {
          title: "Lesson 6: Infection Prevention and Hygiene Awareness",
          explanation: "Infection prevention aims to reduce the spread of harmful microorganisms in healthcare environments. Important principles include appropriate hand hygiene, environmental cleanliness, safe handling of waste, and following approved infection prevention policies. Healthcare workers must receive practical training before performing clinical tasks and should follow the procedures of their institution and relevant health authorities.",
          keyTerms: [
            "Infection: The entry and multiplication of harmful microorganisms in the body.",
            "Microorganism: A very small living organism or biological agent.",
            "Hand hygiene: Practices that maintain hand cleanliness.",
            "Infection prevention: Measures intended to reduce the spread of infections."
          ],
          example: "A healthcare facility promotes hand hygiene and follows approved cleaning policies.",
          activity: "Identify five general infection prevention principles.",
          questions: [
            {
              question: "What is infection prevention?",
              answer: "Measures intended to reduce the spread of infections."
            },
            {
              question: "Mention three infection prevention principles.",
              answer: "Hand hygiene, environmental cleanliness, and safe waste management."
            }
          ]
        },

        {
          title: "Lesson 7: Patient Safety, Comfort, and Observation",
          explanation: "Patient safety means reducing avoidable risks during healthcare. A safe care environment should support privacy, comfort, clear communication, and appropriate supervision. Healthcare professionals may observe and report changes in a patient's condition as part of their authorized duties. Students should understand that clinical observations and decisions require appropriate supervision, training, and approved procedures.",
          keyTerms: [
            "Patient safety: Preventing avoidable harm during healthcare.",
            "Observation: Paying attention to relevant changes or conditions.",
            "Risk: The possibility that something harmful may happen.",
            "Supervision: Guidance and oversight provided by a qualified person."
          ],
          example: "A student informs a qualified supervisor when a patient expresses a new concern.",
          activity: "List five general factors that contribute to a safe patient environment.",
          questions: [
            {
              question: "What is patient safety?",
              answer: "Preventing avoidable harm during healthcare."
            },
            {
              question: "Why should students report concerns to supervisors?",
              answer: "Because qualified professionals are responsible for assessing and responding to clinical concerns."
            }
          ]
        },

        {
          title: "Lesson 8: Documentation, Teamwork, and Professional Conduct",
          explanation: "Healthcare documentation helps authorized professionals communicate important information about patient care. Records should be accurate, clear, timely, and confidential. Teamwork allows healthcare professionals to combine their knowledge and skills to support patients. Professional conduct includes honesty, punctuality, accountability, respect, confidentiality, and working within one's level of competence.",
          keyTerms: [
            "Documentation: Recording relevant information in an organized way.",
            "Teamwork: Working together towards a shared goal.",
            "Accountability: Taking responsibility for one's actions.",
            "Professional conduct: Behaviour that follows professional standards."
          ],
          example: "A healthcare worker records authorized information accurately and communicates relevant concerns to the care team.",
          activity: "Explain five qualities of professional conduct in healthcare.",
          questions: [
            {
              question: "What is documentation?",
              answer: "Recording relevant information in an organized way."
            },
            {
              question: "Why is teamwork important in healthcare?",
              answer: "It helps professionals coordinate their knowledge and responsibilities to support patients."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "Define patient care.",
          answer: "The support and services provided to people who need healthcare."
        },
        {
          question: "Mention four qualities of good patient care.",
          answer: "Respect, safety, compassion, and professionalism."
        },
        {
          question: "What is confidentiality?",
          answer: "Keeping private information appropriately protected."
        },
        {
          question: "Explain active listening.",
          answer: "Paying careful attention to what another person says."
        },
        {
          question: "What is personal hygiene?",
          answer: "Practices that maintain individual cleanliness."
        },
        {
          question: "Define hydration.",
          answer: "Having an appropriate amount of water in the body."
        },
        {
          question: "What is infection prevention?",
          answer: "Measures intended to reduce the spread of infections."
        },
        {
          question: "Define patient safety.",
          answer: "Preventing avoidable harm during healthcare."
        },
        {
          question: "What is documentation?",
          answer: "Recording relevant information in an organized way."
        },
        {
          question: "Mention four qualities of professional conduct.",
          answer: "Honesty, accountability, respect, and confidentiality."
        }
      ],

      summary: "Basic patient care is built on dignity, respect, communication, hygiene, nutrition awareness, infection prevention, patient safety, accurate documentation, and teamwork. Safe healthcare requires appropriate education, professional authorization, supervision, and respect for each patient's rights."
    }

    {
      id: "introduction-to-medical-science",
      title: "Introduction to Medical Science",
      faculty: "Medicine",
      level: "Beginner",
      duration: "6 Lessons",

      description: "This course introduces students to medical science, the study of the human body, health, disease, diagnosis, prevention, and healthcare systems. Students explore the major branches of medical science, the role of healthcare professionals, scientific thinking, medical research, and professional ethics.",

      objectives: [
        "Define medical science and explain its importance.",
        "Understand the major branches of medical science.",
        "Identify the basic organization of the human body.",
        "Understand the relationship between health and disease.",
        "Explain the importance of medical research.",
        "Understand the roles of healthcare professionals.",
        "Recognize the importance of medical ethics and patient safety."
      ],

      lessons: [
        {
          title: "Lesson 1: Meaning and Importance of Medical Science",
          explanation: "Medical science is the field of knowledge concerned with understanding the human body, health, diseases, and ways of preventing and managing illnesses. It combines biology, chemistry, anatomy, physiology, genetics, and other scientific disciplines. Medical science helps healthcare professionals understand health problems and make decisions based on reliable evidence. It also contributes to the development of medicines, diagnostic technologies, and public health programmes.",
          keyTerms: [
            "Medical science: Scientific study of health, the human body, and disease.",
            "Medicine: The field concerned with preventing, diagnosing, and managing illness.",
            "Diagnosis: Identification of a disease or health condition by qualified professionals.",
            "Evidence: Information used to support a conclusion."
          ],
          example: "Researchers study how a disease affects the body to improve prevention and treatment.",
          activity: "Write five reasons medical science is important to society.",
          questions: [
            {
              question: "What is medical science?",
              answer: "The scientific study of health, the human body, and disease."
            },
            {
              question: "Mention three contributions of medical science.",
              answer: "Disease prevention, medical research, and development of diagnostic technologies."
            }
          ]
        },

        {
          title: "Lesson 2: Major Branches of Medical Science",
          explanation: "Medical science contains several specialized branches. Anatomy studies body structures, while physiology studies how the body functions. Pathology examines diseases and their effects. Microbiology studies microorganisms, and pharmacology examines how medicines interact with living systems. Public health focuses on improving the health of populations. These branches work together to provide a broader understanding of human health.",
          keyTerms: [
            "Anatomy: Study of body structures.",
            "Physiology: Study of how the body functions.",
            "Pathology: Study of diseases and their effects.",
            "Microbiology: Study of microorganisms.",
            "Pharmacology: Study of medicines and their effects.",
            "Public health: Protection and improvement of population health."
          ],
          example: "Anatomy explains the structure of the heart, while physiology explains how it functions.",
          activity: "List six branches of medical science and explain what each studies.",
          questions: [
            {
              question: "What does anatomy study?",
              answer: "The structures of the human body."
            },
            {
              question: "What does pharmacology study?",
              answer: "Medicines and their effects on living systems."
            }
          ]
        },

        {
          title: "Lesson 3: Organization of the Human Body",
          explanation: "The human body is organized into different levels. Cells are the basic structural and functional units of life. Similar cells form tissues, tissues form organs, and organs work together in organ systems. Organ systems cooperate to maintain the body's normal activities. Examples include the respiratory system, digestive system, nervous system, circulatory system, and skeletal system.",
          keyTerms: [
            "Cell: The basic structural and functional unit of life.",
            "Tissue: A group of similar cells working together.",
            "Organ: A body structure made of different tissues.",
            "Organ system: A group of organs working together.",
            "Organism: A complete living individual."
          ],
          example: "The heart is an organ that forms part of the circulatory system.",
          activity: "Arrange these terms from the smallest to the largest: organ, cell, organ system, tissue.",
          questions: [
            {
              question: "What is the basic unit of life?",
              answer: "The cell."
            },
            {
              question: "What is an organ system?",
              answer: "A group of organs working together to perform important body functions."
            }
          ]
        },

        {
          title: "Lesson 4: Understanding Health and Disease",
          explanation: "Health is a state of physical, mental, and social wellbeing, not simply the absence of illness. Disease refers to a condition that affects normal body structure or function. Health can be influenced by genetics, lifestyle, environment, nutrition, education, income, and access to healthcare. Understanding these factors helps medical scientists study why diseases occur and how their impact can be reduced.",
          keyTerms: [
            "Health: A state of physical, mental, and social wellbeing.",
            "Disease: A condition that affects normal body structure or function.",
            "Risk factor: A characteristic or exposure associated with increased likelihood of a condition.",
            "Prevention: Actions intended to reduce the likelihood or impact of disease."
          ],
          example: "Medical researchers study how environmental conditions and lifestyle factors influence certain diseases.",
          activity: "Identify five factors that can influence human health.",
          questions: [
            {
              question: "What is health?",
              answer: "A state of physical, mental, and social wellbeing."
            },
            {
              question: "Mention four factors that influence health.",
              answer: "Genetics, lifestyle, environment, and access to healthcare."
            }
          ]
        },

        {
          title: "Lesson 5: Medical Research and Scientific Evidence",
          explanation: "Medical research involves systematic investigations designed to improve understanding of health and disease. Researchers may study diseases, medicines, healthcare services, and public health challenges. Scientific research uses careful methods, ethical standards, data collection, analysis, and interpretation. Evidence-based healthcare uses reliable scientific findings alongside professional expertise and individual patient needs. Research involving people must receive appropriate ethical review and informed consent.",
          keyTerms: [
            "Medical research: Scientific investigation of health-related questions.",
            "Scientific method: An organized approach to investigating questions.",
            "Data: Information collected for analysis.",
            "Evidence-based practice: Decisions informed by reliable research evidence and professional expertise.",
            "Informed consent: Voluntary agreement after receiving understandable information."
          ],
          example: "Researchers compare reliable health information to understand whether a public health programme is effective.",
          activity: "Explain five stages or important elements of a scientific investigation.",
          questions: [
            {
              question: "What is medical research?",
              answer: "Scientific investigation of health-related questions."
            },
            {
              question: "What is informed consent?",
              answer: "Voluntary agreement after receiving understandable information."
            }
          ]
        },

        {
          title: "Lesson 6: Healthcare Professionals and Medical Ethics",
          explanation: "Healthcare is delivered by professionals with different responsibilities. Doctors, nurses, pharmacists, laboratory scientists, radiographers, physiotherapists, and public health professionals contribute different skills. Medical ethics provides principles for responsible healthcare, including respect for patients, confidentiality, honesty, fairness, accountability, and avoiding unnecessary harm. Each professional must work within their training, registration, and authorized responsibilities.",
          keyTerms: [
            "Healthcare professional: A trained and appropriately authorized healthcare worker.",
            "Medical ethics: Principles guiding responsible healthcare decisions and conduct.",
            "Confidentiality: Protection of private patient information.",
            "Accountability: Taking responsibility for professional actions.",
            "Patient safety: Reducing avoidable risks during healthcare."
          ],
          example: "A healthcare professional protects a patient's private information and explains relevant decisions respectfully.",
          activity: "Identify five healthcare professions and describe their general roles.",
          questions: [
            {
              question: "What is medical ethics?",
              answer: "Principles guiding responsible healthcare decisions and conduct."
            },
            {
              question: "Mention four principles of professional healthcare conduct.",
              answer: "Respect, confidentiality, honesty, and accountability."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "Define medical science.",
          answer: "The scientific study of health, the human body, and disease."
        },
        {
          question: "What does anatomy study?",
          answer: "The structures of the human body."
        },
        {
          question: "What does physiology study?",
          answer: "How the body functions."
        },
        {
          question: "What is pathology?",
          answer: "The study of diseases and their effects."
        },
        {
          question: "What is the basic unit of life?",
          answer: "The cell."
        },
        {
          question: "Explain the meaning of an organ system.",
          answer: "A group of organs working together to perform important body functions."
        },
        {
          question: "Define health.",
          answer: "A state of physical, mental, and social wellbeing."
        },
        {
          question: "What is medical research?",
          answer: "Scientific investigation of health-related questions."
        },
        {
          question: "Explain informed consent.",
          answer: "Voluntary agreement after receiving understandable information."
        },
        {
          question: "Mention four principles of medical ethics.",
          answer: "Respect, confidentiality, honesty, and accountability."
        }
      ],

      summary: "Medical science provides the scientific foundation for understanding the human body, health, and disease. Its branches include anatomy, physiology, pathology, microbiology, pharmacology, and public health. Medical research, professional teamwork, patient safety, and ethical conduct are essential parts of modern healthcare."
    },

    {
      id: "human-physiology",
      title: "Human Physiology",
      faculty: "Medicine",
      level: "Beginner",
      duration: "9 Lessons",

      description: "This course introduces students to human physiology, the scientific study of how the human body works. It explains the functions of major body systems, including the nervous, circulatory, respiratory, digestive, urinary, endocrine, and musculoskeletal systems. Students also learn about homeostasis, body regulation, and the relationship between different organs.",

      objectives: [
        "Define human physiology and explain its importance.",
        "Understand the concept of homeostasis.",
        "Describe the general functions of the nervous system.",
        "Understand the basic functions of the circulatory system.",
        "Explain the role of the respiratory system.",
        "Understand digestion and nutrient absorption.",
        "Identify the general functions of the urinary system.",
        "Understand the role of hormones.",
        "Explain how body systems work together."
      ],

      lessons: [
        {
          title: "Lesson 1: Introduction to Human Physiology",
          explanation: "Human physiology is the scientific study of how the human body and its parts function. It examines activities such as breathing, circulation, digestion, movement, communication between cells, and temperature regulation. Physiology is closely related to anatomy: anatomy studies body structures, while physiology explains how those structures work. Understanding physiology provides an important foundation for studying medicine and other health sciences.",
          keyTerms: [
            "Physiology: Study of how living organisms and their parts function.",
            "Anatomy: Study of body structures.",
            "Function: The activity or purpose of a body part.",
            "Organ system: A group of organs working together."
          ],
          example: "Anatomy identifies the heart's chambers, while physiology explains how the heart contributes to blood circulation.",
          activity: "Explain the difference between anatomy and physiology using three examples.",
          questions: [
            {
              question: "What is human physiology?",
              answer: "The scientific study of how the human body and its parts function."
            },
            {
              question: "How is physiology different from anatomy?",
              answer: "Physiology studies functions, while anatomy studies structures."
            }
          ]
        },

        {
          title: "Lesson 2: Homeostasis and Body Regulation",
          explanation: "Homeostasis is the process through which the body maintains a relatively stable internal environment despite changes inside or outside the body. Important regulated conditions include body temperature, blood glucose, water balance, and acidity. Different organs and control systems work together to maintain this balance. The nervous and endocrine systems are particularly important in coordinating many regulatory activities.",
          keyTerms: [
            "Homeostasis: Maintenance of a relatively stable internal environment.",
            "Regulation: Control of a biological process.",
            "Internal environment: Conditions within the body.",
            "Feedback mechanism: A process that helps regulate a system."
          ],
          example: "The body uses different physiological responses to help maintain a suitable internal temperature.",
          activity: "Identify four internal conditions that the body regulates.",
          questions: [
            {
              question: "What is homeostasis?",
              answer: "Maintenance of a relatively stable internal environment."
            },
            {
              question: "Mention three conditions regulated by the body.",
              answer: "Temperature, blood glucose, and water balance."
            }
          ]
        },

        {
          title: "Lesson 3: The Nervous System",
          explanation: "The nervous system coordinates communication and responses throughout the body. It consists of the central nervous system, which includes the brain and spinal cord, and the peripheral nervous system, which connects the central nervous system with other parts of the body. Nerve cells called neurons transmit information. The nervous system supports movement, sensation, memory, thinking, and coordination of many body activities.",
          keyTerms: [
            "Nervous system: The body's major communication and coordination system.",
            "Brain: An organ responsible for many control and processing functions.",
            "Spinal cord: A major pathway for communication between the brain and body.",
            "Neuron: A specialized cell that transmits information.",
            "Central nervous system: The brain and spinal cord."
          ],
          example: "The nervous system helps a person recognize a sound and respond to it.",
          activity: "Draw a simple educational diagram showing the brain, spinal cord, and peripheral nerves.",
          questions: [
            {
              question: "What are the two main parts of the central nervous system?",
              answer: "The brain and spinal cord."
            },
            {
              question: "What is a neuron?",
              answer: "A specialized cell that transmits information."
            }
          ]
        },

        {
          title: "Lesson 4: The Circulatory System",
          explanation: "The circulatory system transports blood throughout the body. Its major components include the heart, blood, and blood vessels. The heart acts as a muscular pump, while blood vessels provide pathways for circulation. Blood transports oxygen, nutrients, hormones, and waste products. The circulatory system works closely with the respiratory system to support the delivery of oxygen to body tissues.",
          keyTerms: [
            "Circulatory system: The system responsible for blood circulation.",
            "Heart: A muscular organ that pumps blood.",
            "Blood: A fluid tissue that transports substances.",
            "Arteries: Blood vessels that carry blood away from the heart.",
            "Veins: Blood vessels that carry blood towards the heart.",
            "Capillaries: Small blood vessels where exchange of substances occurs."
          ],
          example: "Blood carries oxygen from the lungs to different tissues in the body.",
          activity: "Draw a labelled diagram of the heart and identify its general role in circulation.",
          questions: [
            {
              question: "What are the main components of the circulatory system?",
              answer: "The heart, blood, and blood vessels."
            },
            {
              question: "What is the general function of the heart?",
              answer: "It pumps blood through the circulatory system."
            }
          ]
        },

        {
          title: "Lesson 5: The Respiratory System",
          explanation: "The respiratory system is responsible for gas exchange between the body and the environment. Its major structures include the nose, airways, lungs, and diaphragm. Oxygen enters the body through breathing and moves into the blood through the lungs. Carbon dioxide moves from the blood into the lungs and is removed during exhalation. The respiratory system works with the circulatory system to support cellular activities.",
          keyTerms: [
            "Respiration: Processes involved in obtaining and using oxygen and exchanging gases.",
            "Lungs: Major organs responsible for gas exchange.",
            "Trachea: The airway connecting the upper respiratory tract to the bronchi.",
            "Diaphragm: A major muscle involved in breathing.",
            "Alveoli: Tiny air sacs where gas exchange occurs."
          ],
          example: "The lungs allow oxygen to enter the bloodstream and carbon dioxide to leave it.",
          activity: "Create a simple labelled diagram of the respiratory system.",
          questions: [
            {
              question: "What is the main function of the respiratory system?",
              answer: "Gas exchange between the body and the environment."
            },
            {
              question: "Where does gas exchange occur in the lungs?",
              answer: "In the alveoli."
            }
          ]
        },

        {
          title: "Lesson 6: The Digestive System",
          explanation: "The digestive system processes food so that nutrients can be absorbed and used by the body. It includes the mouth, oesophagus, stomach, small intestine, large intestine, and associated organs such as the liver and pancreas. Digestion involves mechanical and chemical processes. Nutrients are absorbed mainly through the small intestine, while the large intestine plays an important role in water absorption and waste formation.",
          keyTerms: [
            "Digestion: Breakdown of food into substances the body can absorb.",
            "Oesophagus: A tube that carries food from the mouth to the stomach.",
            "Stomach: An organ that helps digest food.",
            "Small intestine: The main site of nutrient absorption.",
            "Large intestine: A part of the digestive tract involved in water absorption."
          ],
          example: "The digestive system breaks down food into nutrients that can enter the bloodstream.",
          activity: "Arrange the main digestive tract organs in the order food normally passes through them.",
          questions: [
            {
              question: "What is digestion?",
              answer: "The breakdown of food into substances the body can absorb."
            },
            {
              question: "Where does most nutrient absorption occur?",
              answer: "In the small intestine."
            }
          ]
        },

        {
          title: "Lesson 7: The Urinary System and Fluid Balance",
          explanation: "The urinary system helps remove certain waste products from the blood and regulate water and electrolyte balance. Its main organs are the kidneys, ureters, urinary bladder, and urethra. The kidneys filter blood and produce urine. They also contribute to the regulation of blood pressure, electrolyte levels, and acid-base balance. The urinary system works with other body systems to maintain homeostasis.",
          keyTerms: [
            "Urinary system: The system responsible for producing and removing urine.",
            "Kidneys: Organs that filter blood and produce urine.",
            "Ureters: Tubes that carry urine from the kidneys to the bladder.",
            "Urinary bladder: An organ that stores urine.",
            "Electrolytes: Minerals that carry electrical charges in body fluids."
          ],
          example: "The kidneys help regulate the amount of water and certain minerals in the body.",
          activity: "Draw a labelled diagram showing the major organs of the urinary system.",
          questions: [
            {
              question: "What are the main organs of the urinary system?",
              answer: "The kidneys, ureters, urinary bladder, and urethra."
            },
            {
              question: "What is a major function of the kidneys?",
              answer: "Filtering blood and producing urine."
            }
          ]
        },

        {
          title: "Lesson 8: The Endocrine System and Hormones",
          explanation: "The endocrine system consists of glands that produce and release hormones. Hormones are chemical messengers that help regulate growth, metabolism, reproduction, stress responses, and other body activities. Major endocrine glands include the pituitary gland, thyroid gland, adrenal glands, and pancreas. Hormones travel through the bloodstream and affect specific target cells or organs.",
          keyTerms: [
            "Endocrine system: A system of glands that produce hormones.",
            "Hormone: A chemical messenger produced by cells or glands.",
            "Pituitary gland: An endocrine gland involved in regulating several other glands.",
            "Thyroid gland: A gland involved in regulating metabolism.",
            "Metabolism: Chemical processes that occur within living organisms."
          ],
          example: "Insulin is a hormone that helps regulate blood glucose levels.",
          activity: "List five endocrine glands and identify one general function associated with each.",
          questions: [
            {
              question: "What is a hormone?",
              answer: "A chemical messenger produced by cells or glands."
            },
            {
              question: "What is the general function of the endocrine system?",
              answer: "It regulates body activities through hormones."
            }
          ]
        },

        {
          title: "Lesson 9: Musculoskeletal System and Body Movement",
          explanation: "The musculoskeletal system includes bones, muscles, joints, cartilage, tendons, and ligaments. The skeleton provides support and protection, while muscles help produce movement. Joints connect bones and allow different types of movement. The musculoskeletal system also contributes to posture, stability, and physical activity. It works with the nervous system to coordinate movement.",
          keyTerms: [
            "Skeleton: The framework of bones in the body.",
            "Muscle: Tissue capable of contraction.",
            "Joint: A place where two or more bones meet.",
            "Tendon: Tissue connecting muscle to bone.",
            "Ligament: Tissue connecting bone to bone.",
            "Cartilage: Flexible connective tissue found in several body structures."
          ],
          example: "Muscles and bones work together to support ordinary body movements.",
          activity: "Identify five major functions of the musculoskeletal system.",
          questions: [
            {
              question: "What is the function of the skeleton?",
              answer: "It supports the body and protects important organs."
            },
            {
              question: "What connects muscle to bone?",
              answer: "A tendon."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "Define human physiology.",
          answer: "The scientific study of how the human body and its parts function."
        },
        {
          question: "What is homeostasis?",
          answer: "Maintenance of a relatively stable internal environment."
        },
        {
          question: "Name the two main parts of the central nervous system.",
          answer: "The brain and spinal cord."
        },
        {
          question: "Mention three components of the circulatory system.",
          answer: "The heart, blood, and blood vessels."
        },
        {
          question: "What is the main function of the respiratory system?",
          answer: "Gas exchange between the body and the environment."
        },
        {
          question: "Where does most nutrient absorption occur?",
          answer: "In the small intestine."
        },
        {
          question: "What is a major function of the kidneys?",
          answer: "Filtering blood and producing urine."
        },
        {
          question: "What is a hormone?",
          answer: "A chemical messenger produced by cells or glands."
        },
        {
          question: "What is the function of a tendon?",
          answer: "It connects muscle to bone."
        },
        {
          question: "Why do body systems work together?",
          answer: "To coordinate body activities and maintain normal functioning."
        }
      ],

      summary: "Human physiology explains how the body's systems function and cooperate. Homeostasis maintains internal balance, while the nervous, circulatory, respiratory, digestive, urinary, endocrine, and musculoskeletal systems perform essential activities that support life."
    },

    {
      id: "medical-terminology",
      title: "Medical Terminology",
      faculty: "Medicine",
      level: "Beginner",
      duration: "8 Lessons",

      description: "This course introduces students to the language used in medicine and healthcare. It explains common medical prefixes, suffixes, root words, abbreviations, anatomical directions, body regions, and terms used to describe diseases and healthcare services. Students learn how medical words are formed and how to understand basic medical communication.",

      objectives: [
        "Define medical terminology and explain its importance.",
        "Understand the structure of medical words.",
        "Identify common medical prefixes.",
        "Identify common medical suffixes.",
        "Understand medical root words.",
        "Recognize basic anatomical directions.",
        "Understand common terms related to body systems.",
        "Recognize the importance of accurate medical communication."
      ],

      lessons: [
        {
          title: "Lesson 1: Introduction to Medical Terminology",
          explanation: "Medical terminology is the specialized language used by healthcare professionals to describe body structures, diseases, symptoms, investigations, treatments, and medical procedures. It helps professionals communicate clearly and consistently. Many medical terms are derived from Greek and Latin words. Understanding their parts makes unfamiliar terms easier to interpret. Medical terminology must always be used carefully because inaccurate communication can create misunderstandings.",
          keyTerms: [
            "Medical terminology: Specialized language used in healthcare.",
            "Medical word: A term used to describe a health-related concept.",
            "Root word: The main part of a medical word.",
            "Prefix: A word part placed at the beginning.",
            "Suffix: A word part placed at the end."
          ],
          example: "The term 'cardiology' refers to the study of the heart.",
          activity: "Write ten medical terms and explain their general meanings.",
          questions: [
            {
              question: "What is medical terminology?",
              answer: "The specialized language used in healthcare."
            },
            {
              question: "Why is medical terminology important?",
              answer: "It supports clear and consistent communication among healthcare professionals."
            }
          ]
        },

        {
          title: "Lesson 2: Medical Root Words",
          explanation: "A root word provides the central meaning of a medical term. Many roots refer to body parts, organs, or body systems. For example, cardi means heart, gastr means stomach, neur means nerve, and derm means skin. A medical term may contain more than one root. Learning common roots helps students understand and interpret medical vocabulary.",
          keyTerms: [
            "Cardi: Heart.",
            "Gastr: Stomach.",
            "Neur: Nerve.",
            "Derm: Skin.",
            "Hepat: Liver.",
            "Oste: Bone.",
            "Nephr: Kidney."
          ],
          example: "The root 'hepat' appears in medical words related to the liver.",
          activity: "Create a table containing ten medical roots and their meanings.",
          questions: [
            {
              question: "What does the root 'cardi' mean?",
              answer: "Heart."
            },
            {
              question: "What does the root 'oste' mean?",
              answer: "Bone."
            }
          ]
        },

        {
          title: "Lesson 3: Medical Prefixes",
          explanation: "A prefix is a word part placed at the beginning of a medical term. It changes or adds to the meaning of the root word. Examples include hyper, meaning excessive or above normal; hypo, meaning below normal; tachy, meaning fast; brady, meaning slow; and poly, meaning many or much. Prefixes help describe quantity, position, speed, and other characteristics.",
          keyTerms: [
            "Hyper-: Excessive or above normal.",
            "Hypo-: Below normal or insufficient.",
            "Tachy-: Fast.",
            "Brady-: Slow.",
            "Poly-: Many or much.",
            "Pre-: Before.",
            "Post-: After."
          ],
          example: "The term 'tachycardia' describes an abnormally fast heart rate.",
          activity: "Write seven medical prefixes and provide one example of each.",
          questions: [
            {
              question: "What does 'hyper-' mean?",
              answer: "Excessive or above normal."
            },
            {
              question: "What does 'brady-' mean?",
              answer: "Slow."
            }
          ]
        },

        {
          title: "Lesson 4: Medical Suffixes",
          explanation: "A suffix is a word part added to the end of a medical term. It often describes a condition, process, specialist, or medical procedure. For example, itis means inflammation, logy means the study of, ologist refers to a specialist, and ectomy means surgical removal. Learning suffixes helps students recognize the general meaning of medical words.",
          keyTerms: [
            "-itis: Inflammation.",
            "-logy: Study of.",
            "-ologist: Specialist in a field.",
            "-ectomy: Surgical removal.",
            "-algia: Pain.",
            "-emia: A blood-related condition.",
            "-scopy: Visual examination using an instrument."
          ],
          example: "The word 'dermatology' refers to the study of skin and related conditions.",
          activity: "List eight medical suffixes and explain their meanings.",
          questions: [
            {
              question: "What does '-itis' mean?",
              answer: "Inflammation."
            },
            {
              question: "What does '-ectomy' mean?",
              answer: "Surgical removal."
            }
          ]
        },

        {
          title: "Lesson 5: Anatomical Directions and Positions",
          explanation: "Anatomical terminology provides standardized words for describing the location of body structures. Superior means towards the head, while inferior means towards the feet. Anterior refers to the front, and posterior refers to the back. Medial means towards the body's midline, while lateral means away from the midline. These terms help healthcare professionals describe body locations accurately.",
          keyTerms: [
            "Superior: Towards the head or upper part.",
            "Inferior: Towards the feet or lower part.",
            "Anterior: Towards the front.",
            "Posterior: Towards the back.",
            "Medial: Towards the body's midline.",
            "Lateral: Away from the body's midline.",
            "Proximal: Closer to the point of attachment.",
            "Distal: Farther from the point of attachment."
          ],
          example: "The nose is anterior to the ears.",
          activity: "Draw a simple human-body diagram and label six anatomical directions.",
          questions: [
            {
              question: "What does anterior mean?",
              answer: "Towards the front of the body."
            },
            {
              question: "What does medial mean?",
              answer: "Towards the body's midline."
            }
          ]
        },

        {
          title: "Lesson 6: Common Terms Related to Body Systems",
          explanation: "Medical terminology contains words associated with different body systems. Cardiovascular terms relate to the heart and blood vessels. Respiratory terms relate to breathing and the lungs. Gastrointestinal terms relate to the digestive tract. Neurological terms relate to the brain, spinal cord, and nerves. Renal terms relate to the kidneys. Understanding these categories helps students organize medical vocabulary.",
          keyTerms: [
            "Cardiovascular: Relating to the heart and blood vessels.",
            "Respiratory: Relating to breathing and the respiratory system.",
            "Gastrointestinal: Relating to the digestive tract.",
            "Neurological: Relating to the nervous system.",
            "Renal: Relating to the kidneys.",
            "Musculoskeletal: Relating to muscles and bones."
          ],
          example: "The term 'neurological examination' refers to an examination of aspects of nervous system function by an appropriately qualified professional.",
          activity: "Group twenty medical terms according to their related body systems.",
          questions: [
            {
              question: "What does respiratory mean?",
              answer: "Relating to breathing and the respiratory system."
            },
            {
              question: "What does renal mean?",
              answer: "Relating to the kidneys."
            }
          ]
        },

        {
          title: "Lesson 7: Symptoms, Signs, and Diagnostic Terms",
          explanation: "Healthcare professionals use specific terms to describe what patients experience and what can be observed or measured. A symptom is something experienced and reported by a patient, while a sign is an objective finding observed or measured by a healthcare professional. Diagnosis refers to identifying a disease or condition. Prognosis describes the expected course or outcome of a condition. These terms support accurate clinical communication.",
          keyTerms: [
            "Symptom: A health experience reported by a patient.",
            "Sign: An objective finding observed or measured.",
            "Diagnosis: Identification of a disease or condition.",
            "Prognosis: The expected course or outcome of a condition.",
            "Clinical: Relating to the observation or care of patients."
          ],
          example: "Pain reported by a patient is a symptom, while a measured temperature is an objective finding.",
          activity: "Explain the difference between symptoms, signs, diagnosis, and prognosis.",
          questions: [
            {
              question: "What is a symptom?",
              answer: "A health experience reported by a patient."
            },
            {
              question: "What is a diagnosis?",
              answer: "The identification of a disease or health condition."
            }
          ]
        },

        {
          title: "Lesson 8: Medical Abbreviations and Communication",
          explanation: "Medical abbreviations are shortened forms of words or phrases used in healthcare communication. Some common examples include BP for blood pressure, HR for heart rate, and ECG for electrocardiogram. However, abbreviations may have different meanings in different settings. Healthcare workers must use only approved abbreviations and follow institutional documentation policies. Unclear or unsafe abbreviations should be avoided.",
          keyTerms: [
            "BP: Blood pressure.",
            "HR: Heart rate.",
            "ECG: Electrocardiogram.",
            "MRI: Magnetic resonance imaging.",
            "CT: Computed tomography.",
            "Abbreviation: A shortened form of a word or phrase.",
            "Documentation: Recording relevant information."
          ],
          example: "A medical report may use ECG when referring to an electrocardiogram.",
          activity: "Create a glossary of fifteen common medical abbreviations and their full meanings.",
          questions: [
            {
              question: "What does BP stand for?",
              answer: "Blood pressure."
            },
            {
              question: "What does MRI stand for?",
              answer: "Magnetic resonance imaging."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "Define medical terminology.",
          answer: "The specialized language used in healthcare."
        },
        {
          question: "What is a root word?",
          answer: "The main part of a medical word."
        },
        {
          question: "What does cardi mean?",
          answer: "Heart."
        },
        {
          question: "What does hyper- mean?",
          answer: "Excessive or above normal."
        },
        {
          question: "What does -itis mean?",
          answer: "Inflammation."
        },
        {
          question: "What does posterior mean?",
          answer: "Towards the back of the body."
        },
        {
          question: "What does renal mean?",
          answer: "Relating to the kidneys."
        },
        {
          question: "Differentiate between a symptom and a sign.",
          answer: "A symptom is reported by a patient, while a sign is an objective finding observed or measured."
        },
        {
          question: "What does prognosis mean?",
          answer: "The expected course or outcome of a condition."
        },
        {
          question: "What does ECG stand for?",
          answer: "Electrocardiogram."
        }
      ],

      summary: "Medical terminology provides a shared language for healthcare communication. By learning root words, prefixes, suffixes, anatomical directions, body-system terms, and common abbreviations, students can better understand medical information and professional discussions. Accurate terminology supports clarity and patient safety."
    },

    {
      id: "public-health",
      title: "Public Health",
      faculty: "Medicine",
      level: "Beginner",
      duration: "8 Lessons",

      description: "This course introduces students to public health, the science and practice of protecting and improving the health of populations. It covers disease prevention, health promotion, epidemiology, environmental health, health education, vaccination awareness, public health research, and the importance of healthcare policies.",

      objectives: [
        "Define public health and explain its importance.",
        "Understand the difference between public health and individual healthcare.",
        "Explain disease prevention and health promotion.",
        "Understand the basic principles of epidemiology.",
        "Identify environmental factors affecting public health.",
        "Understand the importance of vaccination programmes.",
        "Explain the role of health education.",
        "Understand public health policies and community participation."
      ],

      lessons: [
        {
          title: "Lesson 1: Introduction to Public Health",
          explanation: "Public health focuses on protecting and improving the health of entire populations rather than concentrating only on individual patients. It uses organized community efforts, research, health education, policies, and preventive programmes. Public health professionals work to reduce health risks, improve living conditions, prevent disease, and promote longer and healthier lives.",
          keyTerms: [
            "Public health: The protection and improvement of population health.",
            "Population: People living within a particular area or group.",
            "Prevention: Actions intended to reduce health risks.",
            "Health promotion: Activities that support healthier lives.",
            "Community: People connected by a shared location or interest."
          ],
          example: "A nationwide vaccination awareness campaign is an example of a public health activity.",
          activity: "Explain five reasons public health is important to society.",
          questions: [
            {
              question: "What is public health?",
              answer: "The protection and improvement of population health."
            },
            {
              question: "What is the main focus of public health?",
              answer: "Improving health and preventing disease across populations."
            }
          ]
        },

        {
          title: "Lesson 2: Public Health and Individual Healthcare",
          explanation: "Individual healthcare focuses on the health needs of a particular person, while public health focuses on the health of populations and communities. Both areas are important and connected. Hospitals provide services to individuals, while public health programmes may improve sanitation, provide health education, monitor disease patterns, and support prevention programmes. Effective health systems combine both approaches.",
          keyTerms: [
            "Individual healthcare: Health services provided to a particular person.",
            "Population health: Health outcomes of a group of people.",
            "Healthcare system: Organizations and services that provide healthcare.",
            "Prevention programme: An organized effort to reduce health risks."
          ],
          example: "A doctor treats an individual patient, while a public health team may organize a community disease-prevention campaign.",
          activity: "Write five differences between public health and individual healthcare.",
          questions: [
            {
              question: "What does individual healthcare focus on?",
              answer: "The health needs of a particular person."
            },
            {
              question: "What does public health focus on?",
              answer: "The health of populations and communities."
            }
          ]
        },

        {
          title: "Lesson 3: Epidemiology and Disease Patterns",
          explanation: "Epidemiology is the study of how health conditions and diseases are distributed within populations and the factors that influence them. Epidemiologists examine information such as age groups, locations, time periods, and possible risk factors. This information helps health authorities understand disease patterns, plan prevention activities, and evaluate public health programmes. Epidemiology is an important foundation of evidence-based public health.",
          keyTerms: [
            "Epidemiology: Study of the distribution and determinants of health conditions in populations.",
            "Incidence: Number of new cases occurring in a population during a specified period.",
            "Prevalence: Total number or proportion of existing cases at a specified time or period.",
            "Outbreak: Occurrence of more cases than normally expected in a particular area or group.",
            "Risk factor: A characteristic or exposure associated with a health outcome."
          ],
          example: "Public health researchers may examine malaria reports from different communities to identify patterns.",
          activity: "Explain the difference between incidence and prevalence using simple examples.",
          questions: [
            {
              question: "What is epidemiology?",
              answer: "The study of the distribution and determinants of health conditions in populations."
            },
            {
              question: "What is incidence?",
              answer: "The number of new cases occurring in a population during a specified period."
            }
          ]
        },

        {
          title: "Lesson 4: Disease Prevention and Health Promotion",
          explanation: "Disease prevention involves activities that reduce the likelihood of illness or limit its effects. Primary prevention aims to stop disease before it develops, secondary prevention focuses on early detection, and tertiary prevention aims to reduce complications and improve quality of life after a condition develops. Health promotion supports informed decisions and healthier environments. These activities require cooperation between individuals, communities, healthcare professionals, and governments.",
          keyTerms: [
            "Primary prevention: Actions intended to prevent disease before it occurs.",
            "Secondary prevention: Early detection and timely management of disease.",
            "Tertiary prevention: Actions intended to reduce complications and disability.",
            "Screening: Testing people who may not have symptoms to identify possible health conditions.",
            "Health promotion: Supporting people to improve their health."
          ],
          example: "A public health programme may educate communities about healthy living and provide information about appropriate screening services.",
          activity: "Give two examples of primary, secondary, and tertiary prevention.",
          questions: [
            {
              question: "What is primary prevention?",
              answer: "Actions intended to prevent disease before it occurs."
            },
            {
              question: "What is secondary prevention?",
              answer: "Early detection and timely management of disease."
            }
          ]
        },

        {
          title: "Lesson 5: Environmental and Occupational Health",
          explanation: "Environmental health examines how surroundings affect human wellbeing. It includes air quality, clean water, sanitation, waste management, food safety, and housing conditions. Occupational health focuses on protecting the health and safety of people in their workplaces. Unsafe working environments can create physical, chemical, biological, and psychological risks. Public health programmes help identify hazards and encourage safer environments.",
          keyTerms: [
            "Environmental health: Study and management of environmental factors affecting health.",
            "Occupational health: Protection of health and safety in workplaces.",
            "Air quality: The condition of air in relation to pollution and health.",
            "Food safety: Practices that protect food from contamination and other hazards.",
            "Workplace hazard: A condition that may cause harm at work."
          ],
          example: "A workplace safety programme educates employees about occupational risks and safe working conditions.",
          activity: "Identify five environmental health problems and five workplace health concerns.",
          questions: [
            {
              question: "What is environmental health?",
              answer: "The study and management of environmental factors affecting health."
            },
            {
              question: "What is occupational health?",
              answer: "The protection of health and safety in workplaces."
            }
          ]
        },

        {
          title: "Lesson 6: Immunization and Public Health Programmes",
          explanation: "Immunization programmes help protect individuals and communities against certain infectious diseases. Vaccination can reduce the spread of disease and protect people who are vulnerable to severe illness. Public health authorities organize vaccination campaigns, maintain records, provide reliable information, and monitor programme performance. Vaccine schedules and eligibility should follow current guidance from recognized health authorities.",
          keyTerms: [
            "Immunization: The process of becoming protected against a disease.",
            "Vaccination: Administration of a vaccine to help develop protection.",
            "Vaccine coverage: The proportion of a target population that receives a specified vaccine.",
            "Public health programme: An organized activity designed to improve population health.",
            "Prevention: Action taken to reduce health risks."
          ],
          example: "A childhood immunization programme works with healthcare facilities to improve access to routine vaccines.",
          activity: "Explain five ways immunization programmes can benefit communities.",
          questions: [
            {
              question: "What is vaccination?",
              answer: "Administration of a vaccine to help develop protection against a disease."
            },
            {
              question: "What is vaccine coverage?",
              answer: "The proportion of a target population that receives a specified vaccine."
            }
          ]
        },

        {
          title: "Lesson 7: Health Education, Research, and Communication",
          explanation: "Public health education helps people understand health risks and make informed decisions. Communication should be accurate, understandable, culturally respectful, and appropriate for the audience. Public health research collects and analyzes information to identify problems and evaluate possible solutions. Researchers must respect privacy, obtain required ethical approvals, and communicate findings responsibly.",
          keyTerms: [
            "Health education: Sharing information that supports informed health decisions.",
            "Health communication: Sharing health information with individuals and populations.",
            "Research: Systematic investigation of a question.",
            "Data collection: Gathering information for analysis.",
            "Ethics: Principles that guide responsible conduct."
          ],
          example: "A community health educator prepares a simple message about safe drinking water.",
          activity: "Prepare a short public health awareness message for a community.",
          questions: [
            {
              question: "Why is public health communication important?",
              answer: "It helps people understand health issues and make informed decisions."
            },
            {
              question: "Why must public health research follow ethical standards?",
              answer: "To protect participants, privacy, dignity, and rights."
            }
          ]
        },

        {
          title: "Lesson 8: Public Health Policy and Community Development",
          explanation: "Public health policy refers to decisions, plans, and actions designed to protect and improve population health. Governments, health authorities, healthcare organizations, researchers, and communities contribute to public health policy. Effective policies may address sanitation, healthcare access, disease prevention, nutrition, environmental protection, and health education. Community participation helps ensure that policies respond to people's actual needs.",
          keyTerms: [
            "Public health policy: Decisions and actions intended to improve population health.",
            "Health system: The people, organizations, and resources involved in healthcare.",
            "Community participation: Involvement of residents in community decisions and activities.",
            "Health equity: Fair opportunities for people to achieve good health.",
            "Evaluation: Assessment of a programme's performance and results."
          ],
          example: "A local government works with community representatives to improve access to clean water and sanitation.",
          activity: "Suggest five public health priorities that could improve a local community.",
          questions: [
            {
              question: "What is public health policy?",
              answer: "Decisions and actions intended to improve population health."
            },
            {
              question: "Why is community participation important?",
              answer: "It helps ensure public health programmes address the actual needs of residents."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "Define public health.",
          answer: "The protection and improvement of population health."
        },
        {
          question: "Differentiate public health from individual healthcare.",
          answer: "Public health focuses on populations, while individual healthcare focuses on a particular person."
        },
        {
          question: "What is epidemiology?",
          answer: "The study of the distribution and determinants of health conditions in populations."
        },
        {
          question: "Define incidence.",
          answer: "The number of new cases occurring in a population during a specified period."
        },
        {
          question: "What is primary prevention?",
          answer: "Actions intended to prevent disease before it occurs."
        },
        {
          question: "Define environmental health.",
          answer: "The study and management of environmental factors affecting health."
        },
        {
          question: "What is occupational health?",
          answer: "The protection of health and safety in workplaces."
        },
        {
          question: "Explain immunization.",
          answer: "The process of becoming protected against a disease."
        },
        {
          question: "Why is health education important?",
          answer: "It helps people understand health issues and make informed decisions."
        },
        {
          question: "What is health equity?",
          answer: "Fair opportunities for people to achieve good health."
        }
      ],

      summary: "Public health protects and improves population wellbeing through disease prevention, epidemiology, environmental health, immunization, research, health education, and effective policies. Cooperation between governments, healthcare professionals, and communities is essential for healthier societies."
    },

    {
      id: "medical-ethics",
      title: "Medical Ethics",
      faculty: "Medicine",
      level: "Beginner",
      duration: "8 Lessons",

      description: "This course introduces students to the ethical principles that guide healthcare professionals. It explores patient rights, confidentiality, informed consent, professional responsibility, honesty, fairness, patient safety, cultural respect, and ethical decision-making in healthcare.",

      objectives: [
        "Define medical ethics and explain its importance.",
        "Understand the four major principles of medical ethics.",
        "Explain patient rights and dignity.",
        "Understand confidentiality and privacy.",
        "Explain informed consent.",
        "Understand professional responsibility and accountability.",
        "Recognize ethical challenges in healthcare.",
        "Understand the importance of fairness and respect."
      ],

      lessons: [
        {
          title: "Lesson 1: Introduction to Medical Ethics",
          explanation: "Medical ethics refers to the moral principles and professional standards that guide decisions and behaviour in healthcare. Healthcare professionals regularly make decisions that affect patients, families, and communities. Ethical principles help them act responsibly, respect human dignity, protect patient rights, and maintain public trust. Ethical conduct is important in hospitals, clinics, laboratories, pharmacies, research institutions, and public health organizations.",
          keyTerms: [
            "Medical ethics: Moral principles guiding healthcare decisions and conduct.",
            "Morality: Beliefs about right and wrong behaviour.",
            "Professionalism: Behaviour that follows professional standards.",
            "Human dignity: The inherent value and worth of every person.",
            "Ethical decision: A decision guided by moral and professional principles."
          ],
          example: "A healthcare professional treats every patient respectfully regardless of social or financial background.",
          activity: "Explain five reasons medical ethics is important in healthcare.",
          questions: [
            {
              question: "What is medical ethics?",
              answer: "Moral principles guiding healthcare decisions and conduct."
            },
            {
              question: "Why is medical ethics important?",
              answer: "It protects patient rights, promotes responsible behaviour, and builds public trust."
            }
          ]
        },

        {
          title: "Lesson 2: The Four Major Principles of Medical Ethics",
          explanation: "Four widely recognized principles guide many healthcare decisions. Autonomy means respecting a patient's right to make informed decisions. Beneficence means acting to promote the patient's wellbeing. Non-maleficence means avoiding unnecessary harm. Justice means treating people fairly and distributing healthcare resources appropriately. These principles may sometimes conflict, so healthcare professionals must carefully consider the circumstances and relevant professional standards.",
          keyTerms: [
            "Autonomy: Respecting a person's informed choices.",
            "Beneficence: Acting to promote wellbeing.",
            "Non-maleficence: Avoiding unnecessary harm.",
            "Justice: Fairness in treatment and resource distribution.",
            "Ethical principle: A standard that guides responsible decisions."
          ],
          example: "Respecting a patient's informed decision demonstrates autonomy, while providing appropriate support demonstrates beneficence.",
          activity: "Write one practical healthcare example for each of the four ethical principles.",
          questions: [
            {
              question: "What is autonomy?",
              answer: "Respecting a person's informed choices."
            },
            {
              question: "What is beneficence?",
              answer: "Acting to promote wellbeing."
            },
            {
              question: "What is non-maleficence?",
              answer: "Avoiding unnecessary harm."
            },
            {
              question: "What is justice?",
              answer: "Fairness in treatment and resource distribution."
            }
          ]
        },

        {
          title: "Lesson 3: Patient Rights and Human Dignity",
          explanation: "Patients have rights that protect their dignity and wellbeing. These include respectful treatment, privacy, understandable information, participation in healthcare decisions, and protection from discrimination. Healthcare professionals should consider patients' cultural backgrounds, personal beliefs, and individual circumstances. Patient rights must be respected in accordance with applicable laws and professional standards.",
          keyTerms: [
            "Patient rights: Standards that protect people receiving healthcare.",
            "Dignity: The inherent value and worth of every person.",
            "Discrimination: Unfair treatment based on personal characteristics or circumstances.",
            "Respect: Recognition of another person's value and rights.",
            "Equality: Providing equal recognition and protection under relevant standards."
          ],
          example: "A healthcare professional provides respectful communication to patients from different backgrounds.",
          activity: "List eight rights that help protect patients in healthcare settings.",
          questions: [
            {
              question: "Why are patient rights important?",
              answer: "They protect patients' dignity, safety, privacy, and participation in healthcare decisions."
            },
            {
              question: "What is discrimination?",
              answer: "Unfair treatment based on personal characteristics or circumstances."
            }
          ]
        },

        {
          title: "Lesson 4: Confidentiality and Patient Privacy",
          explanation: "Confidentiality means protecting private information shared by patients during healthcare. Medical information should only be accessed or shared by authorized people for legitimate purposes. Privacy includes protecting personal conversations, records, and information. Healthcare professionals must follow applicable data protection laws and institutional policies. Information may sometimes need to be disclosed under specific legal or safety requirements, which should be handled through appropriate professional channels.",
          keyTerms: [
            "Confidentiality: Protection of private information.",
            "Privacy: A person's right to control access to personal matters.",
            "Medical record: An organized record of relevant healthcare information.",
            "Data protection: Measures used to protect personal information.",
            "Authorization: Official permission to perform an action."
          ],
          example: "A healthcare worker avoids discussing a patient's private medical information in a public place.",
          activity: "Identify five ways healthcare institutions can protect patient confidentiality.",
          questions: [
            {
              question: "What is confidentiality?",
              answer: "Protection of private information."
            },
            {
              question: "Why should medical records be protected?",
              answer: "To maintain patient privacy, trust, and compliance with applicable rules."
            }
          ]
        },

        {
          title: "Lesson 5: Informed Consent and Patient Autonomy",
          explanation: "Informed consent is a voluntary agreement made after a person receives understandable information about a proposed healthcare intervention. Information may include its purpose, potential benefits, possible risks, and available alternatives. Patients should have an opportunity to ask questions before making decisions. Consent must be obtained according to applicable laws and professional requirements. A person's ability to make a particular decision may require assessment under relevant standards.",
          keyTerms: [
            "Informed consent: Voluntary agreement after receiving understandable information.",
            "Voluntary: Made freely without inappropriate pressure.",
            "Risk: The possibility of an unwanted outcome.",
            "Alternative: Another available option.",
            "Decision-making capacity: Ability to make a particular decision under applicable standards."
          ],
          example: "A qualified professional explains a proposed procedure and gives the patient an opportunity to ask questions.",
          activity: "Explain five important elements of informed consent.",
          questions: [
            {
              question: "What is informed consent?",
              answer: "Voluntary agreement after receiving understandable information."
            },
            {
              question: "Why should patients receive understandable information?",
              answer: "So they can make informed decisions about their healthcare."
            }
          ]
        },

        {
          title: "Lesson 6: Professional Responsibility and Accountability",
          explanation: "Healthcare professionals have responsibilities towards patients, colleagues, institutions, and society. Professional responsibility includes honesty, competence, punctuality, respect, confidentiality, and following approved standards. Accountability means accepting responsibility for one's decisions and actions. Professionals should recognize the limits of their knowledge and seek guidance when necessary. They must never claim qualifications or competencies they do not possess.",
          keyTerms: [
            "Responsibility: A duty to perform expected tasks properly.",
            "Accountability: Taking responsibility for one's actions and decisions.",
            "Competence: Having the required knowledge and ability for a task.",
            "Integrity: Being honest and following moral principles.",
            "Professional standard: An accepted requirement for professional conduct."
          ],
          example: "A healthcare professional recognizes when a task is outside their competence and seeks appropriate supervision.",
          activity: "List seven qualities of a responsible healthcare professional.",
          questions: [
            {
              question: "What is accountability?",
              answer: "Taking responsibility for one's actions and decisions."
            },
            {
              question: "What should a professional do when a task is outside their competence?",
              answer: "Seek appropriate guidance or supervision from a qualified professional."
            }
          ]
        },

        {
          title: "Lesson 7: Ethical Challenges and Decision-Making",
          explanation: "Ethical challenges occur when healthcare decisions involve competing values, responsibilities, or interests. Examples include disagreements about treatment choices, privacy concerns, limited resources, and communication with families. Ethical decision-making involves identifying the problem, gathering relevant information, considering patient rights, applying ethical principles, consulting appropriate professionals, and following applicable laws and policies. Difficult cases may require an ethics committee or senior professional guidance.",
          keyTerms: [
            "Ethical dilemma: A situation involving difficult competing ethical considerations.",
            "Decision-making: The process of choosing between available options.",
            "Consultation: Seeking advice from an appropriate professional.",
            "Ethics committee: A group that supports the consideration of ethical issues.",
            "Policy: An official rule or guideline."
          ],
          example: "A healthcare team seeks appropriate guidance when a patient's preferences and other healthcare responsibilities create an ethical disagreement.",
          activity: "Describe three ethical challenges that may occur in a healthcare environment and explain how professionals should approach them.",
          questions: [
            {
              question: "What is an ethical dilemma?",
              answer: "A situation involving difficult competing ethical considerations."
            },
            {
              question: "Why is consultation important in difficult ethical cases?",
              answer: "It helps professionals consider relevant information, standards, and responsibilities."
            }
          ]
        },

        {
          title: "Lesson 8: Cultural Respect, Fairness, and Professional Trust",
          explanation: "Healthcare professionals serve people with different cultures, languages, beliefs, and life experiences. Cultural respect means recognizing these differences without discrimination. Fairness requires that patients receive appropriate consideration based on their healthcare needs rather than wealth, status, or personal relationships. Trust develops when professionals communicate honestly, protect privacy, act consistently, and respect patient choices. These values support better relationships between healthcare workers and communities.",
          keyTerms: [
            "Cultural respect: Recognition of different cultural backgrounds and beliefs.",
            "Fairness: Treating people justly and without improper discrimination.",
            "Trust: Confidence in another person's honesty and reliability.",
            "Inclusion: Ensuring people are treated with respect and given fair opportunities.",
            "Professional communication: Clear and respectful communication in a professional setting."
          ],
          example: "A healthcare worker makes reasonable communication arrangements for a patient who speaks a different language.",
          activity: "Explain five ways healthcare professionals can build trust with patients.",
          questions: [
            {
              question: "What is cultural respect?",
              answer: "Recognition of different cultural backgrounds and beliefs."
            },
            {
              question: "Why is fairness important in healthcare?",
              answer: "It helps ensure people receive appropriate consideration without improper discrimination."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "Define medical ethics.",
          answer: "Moral principles guiding healthcare decisions and conduct."
        },
        {
          question: "Name the four major principles of medical ethics.",
          answer: "Autonomy, beneficence, non-maleficence, and justice."
        },
        {
          question: "Explain autonomy.",
          answer: "Respecting a person's informed choices."
        },
        {
          question: "What is beneficence?",
          answer: "Acting to promote wellbeing."
        },
        {
          question: "Define confidentiality.",
          answer: "Protection of private information."
        },
        {
          question: "What is informed consent?",
          answer: "Voluntary agreement after receiving understandable information."
        },
        {
          question: "Explain accountability.",
          answer: "Taking responsibility for one's actions and decisions."
        },
        {
          question: "What is an ethical dilemma?",
          answer: "A situation involving difficult competing ethical considerations."
        },
        {
          question: "Why is cultural respect important in healthcare?",
          answer: "It promotes respectful communication and reduces discrimination."
        },
        {
          question: "Mention five qualities of professional healthcare conduct.",
          answer: "Honesty, integrity, respect, competence, and accountability."
        }
      ],

      summary: "Medical ethics provides the moral and professional foundation for responsible healthcare. Its major principles include autonomy, beneficence, non-maleficence, and justice. Patient rights, confidentiality, informed consent, accountability, fairness, and cultural respect help protect patients and strengthen trust in healthcare."
    },

    {
      id: "introduction-to-pharmacy",
      title: "Introduction to Pharmacy",
      faculty: "Pharmacy",
      level: "Beginner",
      duration: "6 Lessons",

      description: "This course introduces students to pharmacy as a healthcare profession and scientific discipline. It explains the history of pharmacy, the responsibilities of pharmacists, medicine classification, pharmaceutical services, medication safety, and the importance of professional ethics. It provides foundational knowledge without teaching students to prescribe or dispense medicines independently.",

      objectives: [
        "Define pharmacy and explain its importance.",
        "Understand the history and development of pharmacy.",
        "Identify the responsibilities of pharmacists.",
        "Understand the major branches of pharmacy.",
        "Recognize different categories of medicines.",
        "Understand the importance of medication safety.",
        "Explain the relationship between pharmacy and public health."
      ],

      lessons: [
        {
          title: "Lesson 1: Meaning and Importance of Pharmacy",
          explanation: "Pharmacy is a health science and profession concerned with medicines, including their development, preparation, quality, storage, distribution, and appropriate use. Pharmacy connects pharmaceutical science with patient care. Pharmacists help ensure that medicines are used safely and appropriately within their professional responsibilities. Pharmacy also contributes to disease prevention, health education, and public health.",
          keyTerms: [
            "Pharmacy: The health science and profession concerned with medicines.",
            "Medicine: A substance or preparation used for medical purposes.",
            "Pharmaceutical science: Scientific study of medicines and related substances.",
            "Medication safety: Practices that reduce risks associated with medicines.",
            "Pharmacist: A registered healthcare professional trained in pharmacy."
          ],
          example: "A pharmacist provides approved information about a medicine and helps patients understand its safe use.",
          activity: "Explain five reasons pharmacy is important to healthcare.",
          questions: [
            {
              question: "What is pharmacy?",
              answer: "The health science and profession concerned with medicines."
            },
            {
              question: "Who is a pharmacist?",
              answer: "A registered healthcare professional trained in pharmacy."
            }
          ]
        },

        {
          title: "Lesson 2: History and Development of Pharmacy",
          explanation: "Pharmacy has developed over many centuries. Early societies used natural substances for health-related purposes. Over time, scientific discoveries improved the understanding of medicines, their ingredients, effects, and quality. Modern pharmacy combines chemistry, biology, pharmacology, technology, and patient care. The profession now includes community pharmacy, hospital pharmacy, pharmaceutical research, manufacturing, and regulatory services.",
          keyTerms: [
            "History of pharmacy: Study of how pharmacy developed over time.",
            "Traditional medicine: Health practices and knowledge developed within cultural traditions.",
            "Modern pharmacy: Pharmacy based on contemporary scientific knowledge and professional standards.",
            "Pharmaceutical industry: Organizations involved in medicine development and production.",
            "Innovation: Introduction of improved methods, products, or ideas."
          ],
          example: "Scientific advances in chemistry helped improve the identification and quality control of pharmaceutical ingredients.",
          activity: "Write a short timeline describing five important stages in the development of pharmacy.",
          questions: [
            {
              question: "How has pharmacy developed?",
              answer: "It has progressed from traditional knowledge to a modern science-based healthcare profession."
            },
            {
              question: "Mention three fields that support modern pharmacy.",
              answer: "Chemistry, biology, and pharmacology."
            }
          ]
        },

        {
          title: "Lesson 3: Roles and Responsibilities of Pharmacists",
          explanation: "Pharmacists have important responsibilities in healthcare. These may include reviewing prescriptions within their professional scope, providing approved medicine information, supporting medication safety, monitoring medicine-related concerns, maintaining appropriate records, and educating patients. Pharmacists also collaborate with doctors, nurses, and other healthcare professionals. Their responsibilities depend on their training, registration, and applicable regulations.",
          keyTerms: [
            "Prescription: An authorized instruction for supplying or using a medicine.",
            "Dispensing: The professional process of supplying prescribed medicines.",
            "Patient counselling: Providing relevant information to help patients understand their medicines.",
            "Medication review: Professional assessment of a person's medicines.",
            "Collaboration: Working with other professionals towards a shared goal."
          ],
          example: "A pharmacist checks relevant prescription information and communicates any concern through appropriate professional channels.",
          activity: "List six responsibilities of a pharmacist in a healthcare setting.",
          questions: [
            {
              question: "Mention three responsibilities of a pharmacist.",
              answer: "Medicine information, medication safety, and professional dispensing services."
            },
            {
              question: "Why do pharmacists collaborate with other healthcare professionals?",
              answer: "To support coordinated and safe patient care."
            }
          ]
        },

        {
          title: "Lesson 4: Major Branches of Pharmacy",
          explanation: "Pharmacy has several branches. Community pharmacy provides medicine-related services to the public. Hospital pharmacy supports medicine management within healthcare facilities. Industrial pharmacy focuses on pharmaceutical manufacturing and quality. Clinical pharmacy involves professional pharmaceutical care in clinical settings. Regulatory pharmacy focuses on standards governing medicines. Research pharmacy contributes to the discovery and development of new pharmaceutical products.",
          keyTerms: [
            "Community pharmacy: Pharmacy services provided to the public.",
            "Hospital pharmacy: Pharmacy services within hospitals and healthcare facilities.",
            "Industrial pharmacy: Pharmaceutical manufacturing and related processes.",
            "Clinical pharmacy: Pharmacy practice focused on patient care and medicine use.",
            "Regulatory pharmacy: Activities concerned with medicine standards and regulation.",
            "Pharmaceutical research: Scientific investigation involving medicines."
          ],
          example: "A hospital pharmacist supports medicine management as part of a hospital healthcare team.",
          activity: "Identify six branches of pharmacy and explain their general functions.",
          questions: [
            {
              question: "What is industrial pharmacy?",
              answer: "The branch concerned with pharmaceutical manufacturing and related processes."
            },
            {
              question: "What is community pharmacy?",
              answer: "Pharmacy services provided to the public."
            }
          ]
        },

        {
          title: "Lesson 5: Medicines and Their Classification",
          explanation: "Medicines can be classified according to their purpose, ingredients, formulation, and legal status. Examples of broad therapeutic categories include pain-relieving medicines, antibiotics, vaccines, medicines used for allergies, and medicines used for cardiovascular conditions. Medicines may also be described by their dosage form, such as tablets, capsules, liquids, creams, or injections. Their use must follow approved guidance and the advice of qualified healthcare professionals.",
          keyTerms: [
            "Medicine classification: Grouping medicines according to relevant characteristics.",
            "Dosage form: The physical form in which a medicine is prepared.",
            "Tablet: A solid dosage form.",
            "Capsule: A medicine preparation enclosed in a shell.",
            "Antibiotic: A medicine used against certain bacterial infections.",
            "Vaccine: A preparation that helps the immune system develop protection."
          ],
          example: "A tablet and a liquid preparation may contain the same active ingredient but have different dosage forms.",
          activity: "Create a table showing ten medicine categories or dosage forms and their general descriptions.",
          questions: [
            {
              question: "What is a dosage form?",
              answer: "The physical form in which a medicine is prepared."
            },
            {
              question: "What is an antibiotic?",
              answer: "A medicine used against certain bacterial infections."
            }
          ]
        },

        {
          title: "Lesson 6: Pharmacy, Public Health, and Professional Ethics",
          explanation: "Pharmacy contributes to public health through medicine safety, vaccination services where authorized, health education, responsible medicine supply, and support for disease prevention. Professional ethics requires pharmacists to protect confidentiality, act honestly, avoid discrimination, maintain competence, and follow applicable laws. Medicines should only be supplied and used according to authorized professional requirements. Students must not independently prescribe, dispense, or recommend medicines.",
          keyTerms: [
            "Public health: Protection and improvement of population health.",
            "Professional ethics: Moral principles guiding professional behaviour.",
            "Confidentiality: Protection of private information.",
            "Medicine regulation: Rules governing medicine quality, safety, and supply.",
            "Professional competence: Knowledge and skills required for authorized practice."
          ],
          example: "A pharmacist provides reliable medicine-safety education and follows professional requirements when supplying medicines.",
          activity: "Explain five ways pharmacy contributes to public health.",
          questions: [
            {
              question: "How does pharmacy support public health?",
              answer: "Through medicine safety, health education, responsible medicine supply, and authorized prevention services."
            },
            {
              question: "Why is professional ethics important in pharmacy?",
              answer: "It promotes responsible practice, protects patients, and supports public trust."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "Define pharmacy.",
          answer: "The health science and profession concerned with medicines."
        },
        {
          question: "Who is a pharmacist?",
          answer: "A registered healthcare professional trained in pharmacy."
        },
        {
          question: "Mention three fields that support modern pharmacy.",
          answer: "Chemistry, biology, and pharmacology."
        },
        {
          question: "Mention four responsibilities of pharmacists.",
          answer: "Medicine information, medication safety, professional dispensing, and patient education."
        },
        {
          question: "What is community pharmacy?",
          answer: "Pharmacy services provided to the public."
        },
        {
          question: "Define industrial pharmacy.",
          answer: "The branch concerned with pharmaceutical manufacturing and related processes."
        },
        {
          question: "What is a dosage form?",
          answer: "The physical form in which a medicine is prepared."
        },
        {
          question: "What is an antibiotic?",
          answer: "A medicine used against certain bacterial infections."
        },
        {
          question: "Why is medication safety important?",
          answer: "It helps reduce medicine-related risks and protects patients."
        },
        {
          question: "Explain the importance of pharmacy ethics.",
          answer: "It promotes responsible practice, protects patients, and supports public trust."
        }
      ],

      summary: "Pharmacy is an important healthcare science and profession concerned with medicines and their appropriate use. Its branches include community, hospital, clinical, industrial, regulatory, and research pharmacy. Pharmacists contribute to patient care, medicine safety, public health, and professional education."
    },

    {
      id: "pharmaceutical-science",
      title: "Pharmaceutical Science",
      faculty: "Pharmacy",
      level: "Beginner",
      duration: "8 Lessons",

      description: "This course introduces the scientific foundations of pharmaceutical science. Students explore pharmaceutical chemistry, pharmaceutics, drug formulation concepts, medicine quality, manufacturing principles, packaging, storage, and pharmaceutical research. The course provides general academic knowledge and does not authorize students to manufacture, prepare, or supply medicines.",

      objectives: [
        "Define pharmaceutical science.",
        "Understand the relationship between chemistry and medicines.",
        "Identify the major areas of pharmaceutical science.",
        "Understand basic pharmaceutical formulation concepts.",
        "Explain the importance of medicine quality control.",
        "Understand pharmaceutical manufacturing principles.",
        "Recognize the importance of packaging and storage.",
        "Describe the role of pharmaceutical research."
      ],

      lessons: [
        {
          title: "Lesson 1: Introduction to Pharmaceutical Science",
          explanation: "Pharmaceutical science is the scientific study of medicines and the processes involved in their discovery, development, formulation, production, evaluation, and use. It combines chemistry, biology, physics, and other scientific disciplines. Pharmaceutical scientists investigate how medicines are designed, how their quality is maintained, and how scientific evidence supports their safe and effective use.",
          keyTerms: [
            "Pharmaceutical science: Scientific study of medicines.",
            "Drug development: Scientific process of developing a potential medicine.",
            "Formulation: Scientific design of a medicine's composition and dosage form.",
            "Quality assurance: Organized activities that help ensure quality standards are met.",
            "Research: Systematic investigation to develop knowledge."
          ],
          example: "Scientists study the properties of pharmaceutical ingredients before developing a medicine formulation.",
          activity: "Explain the meaning of pharmaceutical science and identify five scientific disciplines that contribute to it.",
          questions: [
            {
              question: "What is pharmaceutical science?",
              answer: "The scientific study of medicines and their discovery, development, formulation, production, and evaluation."
            },
            {
              question: "Mention three sciences that support pharmaceutical science.",
              answer: "Chemistry, biology, and physics."
            }
          ]
        },

        {
          title: "Lesson 2: Pharmaceutical Chemistry",
          explanation: "Pharmaceutical chemistry applies chemical principles to the study of medicines. It examines the structures, properties, composition, and chemical behaviour of pharmaceutical substances. Understanding chemical properties helps scientists investigate medicine stability, purity, compatibility, and quality. Pharmaceutical chemistry also contributes to the discovery and improvement of potential medicines.",
          keyTerms: [
            "Chemical structure: Arrangement of atoms in a substance.",
            "Molecule: A group of atoms chemically bonded together.",
            "Active pharmaceutical ingredient: The ingredient responsible for the intended pharmaceutical activity.",
            "Purity: The extent to which a substance is free from unwanted materials.",
            "Stability: The ability of a substance to maintain its required properties over time."
          ],
          example: "Pharmaceutical scientists study chemical structures to understand how different substances behave under specified conditions.",
          activity: "Write short explanations of chemical structure, molecule, purity, and stability.",
          questions: [
            {
              question: "What is pharmaceutical chemistry?",
              answer: "The application of chemistry to the study and development of medicines."
            },
            {
              question: "What is an active pharmaceutical ingredient?",
              answer: "The ingredient responsible for the intended pharmaceutical activity."
            }
          ]
        },

        {
          title: "Lesson 3: Pharmaceutics and Dosage Forms",
          explanation: "Pharmaceutics is the branch of pharmaceutical science concerned with converting pharmaceutical substances into suitable dosage forms. Dosage forms are designed to support accurate, consistent, and appropriate medicine delivery. Common examples include tablets, capsules, oral liquids, creams, ointments, and injections. The selection of a dosage form depends on scientific, patient-related, and regulatory considerations.",
          keyTerms: [
            "Pharmaceutics: Science of designing and developing medicine dosage forms.",
            "Dosage form: Physical form in which a medicine is presented.",
            "Tablet: A solid medicine preparation.",
            "Capsule: A preparation enclosed in a shell.",
            "Suspension: A liquid preparation containing dispersed particles.",
            "Emulsion: A mixture of liquids that do not normally mix."
          ],
          example: "A pharmaceutical product may be developed as a tablet or liquid depending on its scientific properties and intended use.",
          activity: "Create a table of six dosage forms and describe each one.",
          questions: [
            {
              question: "What is pharmaceutics?",
              answer: "The science concerned with designing and developing medicine dosage forms."
            },
            {
              question: "Mention four examples of dosage forms.",
              answer: "Tablets, capsules, oral liquids, and creams."
            }
          ]
        },

        {
          title: "Lesson 4: Pharmaceutical Ingredients and Excipients",
          explanation: "A pharmaceutical product may contain an active pharmaceutical ingredient and other materials called excipients. Excipients are included for specific formulation purposes, such as supporting stability, consistency, appearance, or manufacturing quality. Excipients are selected through scientific evaluation and must meet applicable quality and safety requirements. The final formulation is assessed to ensure that its components are suitable for the intended product.",
          keyTerms: [
            "Active ingredient: Component responsible for the intended pharmaceutical activity.",
            "Excipient: An ingredient included for a supporting formulation function.",
            "Binder: An excipient used to support cohesion in certain solid formulations.",
            "Disintegrant: An excipient that helps a suitable tablet break apart.",
            "Preservative: A substance used in certain products to control microbial growth.",
            "Formulation component: Any material included in a pharmaceutical formulation."
          ],
          example: "A tablet formulation may contain an active ingredient and excipients that support its physical quality.",
          activity: "Explain the difference between an active ingredient and an excipient.",
          questions: [
            {
              question: "What is an excipient?",
              answer: "An ingredient included in a pharmaceutical formulation for a supporting function."
            },
            {
              question: "Why are excipients used?",
              answer: "They support properties such as stability, consistency, appearance, and manufacturing quality."
            }
          ]
        },

        {
          title: "Lesson 5: Pharmaceutical Manufacturing",
          explanation: "Pharmaceutical manufacturing involves producing medicines under controlled conditions and approved quality standards. It includes material evaluation, production planning, equipment qualification, process monitoring, documentation, packaging, and quality testing. Good Manufacturing Practice provides important principles for maintaining product quality and reducing contamination, errors, and inconsistencies. Pharmaceutical manufacturing must be carried out by appropriately qualified and authorized organizations.",
          keyTerms: [
            "Manufacturing: Organized production of goods.",
            "Good Manufacturing Practice: Standards and principles for pharmaceutical production.",
            "Batch: A defined quantity of a product produced under specified conditions.",
            "Documentation: Recorded information about manufacturing activities.",
            "Contamination: Unwanted introduction of substances or microorganisms.",
            "Process control: Monitoring activities to maintain required production conditions."
          ],
          example: "A pharmaceutical manufacturer maintains records showing how each production batch was made and evaluated.",
          activity: "Describe five general stages involved in pharmaceutical manufacturing.",
          questions: [
            {
              question: "What is pharmaceutical manufacturing?",
              answer: "The controlled production of medicines under approved quality standards."
            },
            {
              question: "What is Good Manufacturing Practice?",
              answer: "A set of standards and principles designed to support pharmaceutical product quality."
            }
          ]
        },

        {
          title: "Lesson 6: Pharmaceutical Quality Control",
          explanation: "Quality control involves testing and evaluating pharmaceutical materials and products against established specifications. It helps identify whether products meet required standards for identity, strength, purity, performance, and other quality characteristics. Quality control works together with quality assurance. Quality assurance focuses on the overall systems and processes used to maintain quality, while quality control focuses on evaluation and testing.",
          keyTerms: [
            "Quality control: Testing and evaluation against quality specifications.",
            "Quality assurance: Systems designed to provide confidence that quality requirements are met.",
            "Specification: An established requirement used to evaluate a product.",
            "Identity testing: Evaluation used to establish the identity of a material.",
            "Purity testing: Evaluation of unwanted substances or impurities.",
            "Compliance: Meeting applicable requirements and standards."
          ],
          example: "A quality-control laboratory evaluates pharmaceutical samples using approved testing methods.",
          activity: "Compare quality assurance and quality control using five differences.",
          questions: [
            {
              question: "What is quality control?",
              answer: "Testing and evaluating materials or products against established specifications."
            },
            {
              question: "What is the difference between quality assurance and quality control?",
              answer: "Quality assurance focuses on systems that maintain quality, while quality control focuses on testing and evaluation."
            }
          ]
        },

        {
          title: "Lesson 7: Pharmaceutical Packaging and Storage",
          explanation: "Packaging protects pharmaceutical products from environmental and physical factors that may affect their quality. It can also provide identification, instructions, batch information, and expiry information. Storage requirements depend on the characteristics of each product and its approved specifications. Temperature, humidity, light, and packaging conditions may influence product stability. Pharmaceutical products should be stored and transported according to their authorized requirements.",
          keyTerms: [
            "Packaging: Materials and systems used to contain and protect a product.",
            "Primary packaging: Packaging that directly contains the pharmaceutical product.",
            "Secondary packaging: Additional packaging surrounding the primary package.",
            "Shelf life: The approved period during which a product is expected to meet specifications.",
            "Expiry date: The date marking the end of the approved product validity period.",
            "Storage condition: Environmental requirements for maintaining product quality."
          ],
          example: "A medicine label may state specific storage conditions that help preserve its quality.",
          activity: "Explain five functions of pharmaceutical packaging.",
          questions: [
            {
              question: "Why is pharmaceutical packaging important?",
              answer: "It protects products and provides important identification and product information."
            },
            {
              question: "What is shelf life?",
              answer: "The approved period during which a product is expected to meet its specifications."
            }
          ]
        },

        {
          title: "Lesson 8: Pharmaceutical Research and Innovation",
          explanation: "Pharmaceutical research develops scientific knowledge about medicines and healthcare products. Research may investigate potential pharmaceutical substances, formulation properties, product quality, stability, and medicine performance. The development of a new medicine involves several stages of laboratory investigation, evaluation, clinical research, regulatory review, and monitoring. Research must follow ethical standards, scientific methods, and applicable regulations.",
          keyTerms: [
            "Pharmaceutical research: Scientific investigation involving medicines.",
            "Innovation: Development of new or improved scientific approaches.",
            "Preclinical research: Research conducted before studies involving human participants.",
            "Clinical research: Scientific research involving human participants under approved ethical and regulatory conditions.",
            "Regulatory review: Assessment by an authorized regulatory body.",
            "Evidence: Information obtained through systematic investigation."
          ],
          example: "Researchers may investigate whether a new pharmaceutical formulation maintains its quality under specified conditions.",
          activity: "Write an essay explaining the importance of pharmaceutical research and innovation.",
          questions: [
            {
              question: "What is pharmaceutical research?",
              answer: "Scientific investigation aimed at improving knowledge about medicines and pharmaceutical products."
            },
            {
              question: "Why is ethical approval important in clinical research?",
              answer: "It helps protect participants and ensures research follows accepted ethical standards."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "Define pharmaceutical science.",
          answer: "The scientific study of medicines and their development, formulation, production, and evaluation."
        },
        {
          question: "Mention four scientific disciplines that support pharmaceutical science.",
          answer: "Chemistry, biology, physics, and pharmacology."
        },
        {
          question: "What is pharmaceutical chemistry?",
          answer: "The application of chemistry to the study and development of medicines."
        },
        {
          question: "Define pharmaceutics.",
          answer: "The science concerned with designing and developing medicine dosage forms."
        },
        {
          question: "What is an excipient?",
          answer: "An ingredient included in a pharmaceutical formulation for a supporting function."
        },
        {
          question: "What is Good Manufacturing Practice?",
          answer: "Standards and principles designed to support pharmaceutical manufacturing quality."
        },
        {
          question: "Explain quality control.",
          answer: "Testing and evaluating pharmaceutical materials and products against established specifications."
        },
        {
          question: "State three functions of pharmaceutical packaging.",
          answer: "Protection, identification, and provision of product information."
        },
        {
          question: "Define shelf life.",
          answer: "The approved period during which a product is expected to meet its specifications."
        },
        {
          question: "Why is pharmaceutical research important?",
          answer: "It develops scientific knowledge and supports the discovery and improvement of pharmaceutical products."
        }
      ],

      summary: "Pharmaceutical science combines several scientific disciplines to support the discovery, development, formulation, production, evaluation, and quality management of medicines. Its major areas include pharmaceutical chemistry, pharmaceutics, manufacturing, quality control, packaging, storage, and research. Professional pharmaceutical activities require appropriate education, authorization, and compliance with applicable regulations."
    },

    {
      id: "drug-safety-education",
      title: "Drug Safety Education",
      faculty: "Pharmacy",
      level: "Beginner",
      duration: "8 Lessons",

      description: "This course introduces the principles of medicine safety and responsible medicine use. Students learn about medicine-related risks, adverse reactions, medication errors, medicine labels, safe storage, pharmacovigilance, and the responsibilities of healthcare professionals. It is an educational course and does not authorize students to prescribe, recommend, or administer medicines.",

      objectives: [
        "Define drug safety and explain its importance.",
        "Understand the concept of adverse drug reactions.",
        "Identify common categories of medication errors.",
        "Understand the importance of medicine labels.",
        "Recognize factors that can affect medicine safety.",
        "Explain pharmacovigilance.",
        "Understand safe medicine storage principles.",
        "Recognize the importance of professional supervision."
      ],

      lessons: [
        {
          title: "Lesson 1: Introduction to Drug Safety",
          explanation: "Drug safety refers to the principles and activities used to reduce risks associated with medicines. Every medicine must be evaluated for quality, safety, and effectiveness before it is approved for appropriate use. However, no medicine is completely free from risk. Healthcare professionals and regulatory organizations monitor medicine safety throughout its use. Drug safety education helps people understand the importance of following authorized instructions and reporting medicine-related concerns.",
          keyTerms: [
            "Drug safety: Practices used to reduce risks associated with medicines.",
            "Medicine risk: The possibility of unwanted effects or harm associated with a medicine.",
            "Benefit-risk assessment: Evaluation of expected benefits against possible risks.",
            "Medicine monitoring: Observation and evaluation of medicine safety.",
            "Patient safety: Prevention and reduction of avoidable harm in healthcare."
          ],
          example: "A healthcare professional reviews available medicine information and considers possible risks before making an authorized treatment decision.",
          activity: "Explain five reasons why drug safety is important in healthcare.",
          questions: [
            {
              question: "What is drug safety?",
              answer: "The principles and activities used to reduce risks associated with medicines."
            },
            {
              question: "Are all medicines completely free from risk?",
              answer: "No. Medicines may have risks and unwanted effects."
            }
          ]
        },

        {
          title: "Lesson 2: Adverse Drug Reactions",
          explanation: "An adverse drug reaction is an unwanted and harmful response associated with the use of a medicine. Reactions can differ in severity, frequency, and nature. Some may be predictable from a medicine's known properties, while others may be unexpected. The possibility of an adverse reaction depends on several factors, including the medicine, the individual, and relevant health circumstances. Suspected serious reactions should be assessed by qualified healthcare professionals.",
          keyTerms: [
            "Adverse drug reaction: An unwanted harmful response associated with a medicine.",
            "Side effect: An additional effect associated with a medicine.",
            "Serious adverse reaction: A reaction that meets established seriousness criteria.",
            "Allergy: An immune-system reaction to a substance.",
            "Hypersensitivity: An exaggerated response to a substance.",
            "Monitoring: Ongoing observation for changes or unwanted effects."
          ],
          example: "A person who experiences an unexpected reaction after receiving a medicine should seek assessment from a qualified healthcare professional.",
          activity: "Differentiate between an adverse drug reaction, a side effect, and an allergic reaction.",
          questions: [
            {
              question: "What is an adverse drug reaction?",
              answer: "An unwanted harmful response associated with the use of a medicine."
            },
            {
              question: "Who should assess a suspected serious medicine reaction?",
              answer: "A qualified healthcare professional."
            }
          ]
        },

        {
          title: "Lesson 3: Medication Errors",
          explanation: "A medication error is a preventable event that may lead to inappropriate medicine use or patient harm. Errors can occur during prescribing, documentation, dispensing, administration, or monitoring. Contributing factors may include unclear communication, incomplete information, similar medicine names, interruptions, and inadequate procedures. Healthcare organizations use reporting systems, staff education, clear documentation, and safety checks to reduce these errors.",
          keyTerms: [
            "Medication error: A preventable event involving inappropriate medicine use.",
            "Prescribing error: An error occurring during the prescribing process.",
            "Dispensing error: An error occurring during the supply of a medicine.",
            "Administration error: An error occurring during medicine administration.",
            "Documentation: Accurate recording of relevant information.",
            "Patient identification: Process of confirming the correct patient's identity."
          ],
          example: "A hospital introduces clear documentation procedures to reduce misunderstandings between healthcare professionals.",
          activity: "Identify five possible causes of medication errors and suggest general prevention measures.",
          questions: [
            {
              question: "What is a medication error?",
              answer: "A preventable event that may lead to inappropriate medicine use or patient harm."
            },
            {
              question: "Mention three factors that may contribute to medication errors.",
              answer: "Poor communication, incomplete information, and interruptions."
            }
          ]
        },

        {
          title: "Lesson 4: Understanding Medicine Labels",
          explanation: "Medicine labels provide important information about pharmaceutical products. They may contain the product name, active ingredient, strength, dosage form, manufacturer, batch number, expiry date, storage instructions, and approved directions. Understanding labels helps authorized professionals identify products and communicate accurate information. Patients should not guess how to use a medicine when information is unclear. They should seek clarification from a qualified professional.",
          keyTerms: [
            "Medicine label: Information printed on a medicine package.",
            "Active ingredient: Component responsible for the intended pharmaceutical activity.",
            "Strength: Amount of active ingredient expressed according to the product specification.",
            "Batch number: Identifier assigned to a production batch.",
            "Expiry date: Date marking the end of the approved validity period.",
            "Manufacturer: Organization responsible for producing a pharmaceutical product."
          ],
          example: "A medicine package may display its product name, strength, batch number, and expiry date.",
          activity: "Draw a sample medicine package and identify ten types of information commonly found on its label. Use a fictional product for the exercise.",
          questions: [
            {
              question: "What is the purpose of a medicine label?",
              answer: "To provide important product identification, quality, storage, and use information."
            },
            {
              question: "What is a batch number?",
              answer: "An identifier assigned to a production batch."
            }
          ]
        },

        {
          title: "Lesson 5: Factors Affecting Medicine Safety",
          explanation: "Medicine safety can be influenced by several factors, including age, health conditions, allergies, other medicines, product quality, and individual differences. Environmental factors such as unsuitable storage may also affect product quality. Healthcare professionals consider relevant information before making decisions about medicine use. Accurate medical histories and honest communication help reduce avoidable risks.",
          keyTerms: [
            "Contraindication: A condition or factor that makes a particular treatment inappropriate.",
            "Drug interaction: An effect that occurs when substances influence one another.",
            "Allergy history: Information about previous allergic reactions.",
            "Medical history: Relevant information about a person's health.",
            "Product quality: The extent to which a product meets established standards.",
            "Individual variation: Differences in how people respond to substances."
          ],
          example: "A healthcare professional reviews a patient's allergy history before making an appropriate medicine-related decision.",
          activity: "Describe six factors that healthcare professionals may consider when assessing medicine safety.",
          questions: [
            {
              question: "What is a drug interaction?",
              answer: "An effect that occurs when substances influence one another."
            },
            {
              question: "Why is allergy history important?",
              answer: "It helps healthcare professionals identify possible allergy-related risks."
            }
          ]
        },

        {
          title: "Lesson 6: Pharmacovigilance and Medicine Reporting",
          explanation: "Pharmacovigilance is the science and activities concerned with detecting, assessing, understanding, and preventing adverse effects and other medicine-related problems. It supports medicine safety after products enter the market. Healthcare professionals, manufacturers, regulatory authorities, and other approved reporting participants contribute to pharmacovigilance systems. Reporting suspected reactions helps organizations identify possible safety signals and take appropriate action.",
          keyTerms: [
            "Pharmacovigilance: Science and activities focused on medicine safety monitoring.",
            "Safety signal: Information suggesting a possible new medicine-related risk.",
            "Adverse event: An unwanted medical occurrence following exposure to a medicine, whether or not caused by it.",
            "Reporting system: Organized process for submitting safety information.",
            "Regulatory authority: An official organization responsible for regulating medicines.",
            "Risk management: Activities designed to identify and reduce risks."
          ],
          example: "A healthcare professional reports a suspected medicine-related safety concern through an approved reporting system.",
          activity: "Explain how pharmacovigilance contributes to public health and medicine safety.",
          questions: [
            {
              question: "Define pharmacovigilance.",
              answer: "The science and activities concerned with detecting, assessing, understanding, and preventing medicine-related problems."
            },
            {
              question: "Why are suspected adverse reactions reported?",
              answer: "To help identify possible safety signals and improve medicine safety."
            }
          ]
        },

        {
          title: "Lesson 7: Safe Medicine Storage",
          explanation: "Appropriate medicine storage helps maintain product quality throughout its approved shelf life. Different products may have different storage requirements. Factors such as temperature, moisture, light, packaging integrity, and access by children may be important. Medicines should remain in their original labelled packaging where appropriate and should be stored according to the manufacturer's approved instructions. Damaged, expired, or unidentified products require professional assessment and appropriate handling.",
          keyTerms: [
            "Medicine storage: Keeping medicines under specified environmental conditions.",
            "Temperature control: Maintaining a required temperature range.",
            "Humidity: Amount of moisture present in the air.",
            "Packaging integrity: Condition of packaging and its ability to protect the product.",
            "Shelf life: Approved period during which a product is expected to meet specifications.",
            "Product degradation: Deterioration in a product's quality."
          ],
          example: "A pharmacy follows the storage conditions stated by the manufacturer for each pharmaceutical product.",
          activity: "Write six general principles of responsible medicine storage.",
          questions: [
            {
              question: "Why is proper medicine storage important?",
              answer: "It helps maintain medicine quality and protect products from deterioration."
            },
            {
              question: "What factors may affect medicine storage?",
              answer: "Temperature, moisture, light, and packaging conditions."
            }
          ]
        },

        {
          title: "Lesson 8: Responsibilities and Ethics in Drug Safety",
          explanation: "Drug safety is a shared responsibility. Pharmacists, doctors, nurses, manufacturers, regulators, and patients all have roles in reducing medicine-related risks. Professionals must work within their training and authorization, maintain accurate records, respect confidentiality, communicate clearly, and report relevant safety concerns. Students must understand that academic knowledge does not replace professional qualification, registration, or authorization.",
          keyTerms: [
            "Professional responsibility: Duties expected from a qualified professional.",
            "Authorization: Official permission to perform a regulated activity.",
            "Confidentiality: Protection of private information.",
            "Accountability: Responsibility for professional actions and decisions.",
            "Ethical practice: Conduct guided by accepted moral and professional standards.",
            "Teamwork: Cooperation between people working towards a shared objective."
          ],
          example: "A healthcare team uses clear communication and approved procedures when responding to a medicine safety concern.",
          activity: "Explain five ethical responsibilities of healthcare professionals involved in medicine safety.",
          questions: [
            {
              question: "Who shares responsibility for drug safety?",
              answer: "Healthcare professionals, manufacturers, regulators, and patients all have important roles."
            },
            {
              question: "Why must students work within their level of training?",
              answer: "To protect patients and comply with professional and legal requirements."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "Define drug safety.",
          answer: "The principles and activities used to reduce risks associated with medicines."
        },
        {
          question: "What is an adverse drug reaction?",
          answer: "An unwanted harmful response associated with a medicine."
        },
        {
          question: "Define medication error.",
          answer: "A preventable event that may lead to inappropriate medicine use or patient harm."
        },
        {
          question: "Mention four types of medication errors.",
          answer: "Prescribing, documentation, dispensing, and administration errors."
        },
        {
          question: "State four details commonly found on medicine labels.",
          answer: "Product name, strength, batch number, and expiry date."
        },
        {
          question: "What is a drug interaction?",
          answer: "An effect that occurs when substances influence one another."
        },
        {
          question: "Define pharmacovigilance.",
          answer: "Science and activities focused on detecting, assessing, understanding, and preventing medicine-related problems."
        },
        {
          question: "Why is medicine storage important?",
          answer: "It helps maintain product quality and prevent deterioration."
        },
        {
          question: "Mention four factors that may affect medicine safety.",
          answer: "Allergies, health conditions, interactions, and product quality."
        },
        {
          question: "Why is professional authorization important?",
          answer: "It ensures regulated activities are performed by appropriately qualified and authorized people."
        }
      ],

      summary: "Drug safety education develops an understanding of medicine-related risks, adverse reactions, medication errors, medicine labels, pharmacovigilance, storage, and professional ethics. Safe medicine systems depend on scientific evidence, accurate communication, responsible reporting, quality standards, and qualified healthcare professionals."
    },

    {
      id: "pharmacology-basics",
      title: "Pharmacology Basics",
      faculty: "Pharmacy",
      level: "Beginner",
      duration: "8 Lessons",

      description: "This course introduces the fundamental concepts of pharmacology, the scientific study of how medicines and other substances interact with living organisms. Students explore basic pharmacological terminology, drug classification, pharmacokinetics, pharmacodynamics, medicine interactions, therapeutic effects, and safety monitoring. The course is for academic understanding only and does not provide authority to prescribe or administer medicines.",

      objectives: [
        "Define pharmacology and explain its importance.",
        "Understand the difference between pharmacokinetics and pharmacodynamics.",
        "Identify major branches of pharmacology.",
        "Understand basic medicine classification.",
        "Explain the general concept of medicine absorption and distribution.",
        "Understand medicine metabolism and elimination.",
        "Recognize therapeutic effects and adverse effects.",
        "Explain the importance of professional medicine monitoring."
      ],

      lessons: [
        {
          title: "Lesson 1: Introduction to Pharmacology",
          explanation: "Pharmacology is the scientific study of medicines and other substances and how they interact with living organisms. It examines how substances produce effects, how the body processes them, and how their benefits and risks are evaluated. Pharmacology supports medicine discovery, treatment research, drug safety, and the development of evidence-based healthcare practices.",
          keyTerms: [
            "Pharmacology: Scientific study of medicines and their interactions with living organisms.",
            "Drug: A substance that can produce biological effects.",
            "Therapeutics: The study and application of treatments.",
            "Pharmacologist: A scientist who studies pharmacology.",
            "Medicine safety: Activities aimed at reducing medicine-related risks."
          ],
          example: "Researchers study how a medicine interacts with the body before its appropriate use is authorized.",
          activity: "Define pharmacology and explain five ways it contributes to healthcare.",
          questions: [
            {
              question: "What is pharmacology?",
              answer: "The scientific study of medicines and their interactions with living organisms."
            },
            {
              question: "Why is pharmacology important?",
              answer: "It supports medicine development, understanding of drug effects, and medicine safety."
            }
          ]
        },

        {
          title: "Lesson 2: Branches of Pharmacology",
          explanation: "Pharmacology contains several specialized branches. Pharmacodynamics studies the effects of medicines on the body. Pharmacokinetics studies how the body absorbs, distributes, metabolizes, and eliminates medicines. Clinical pharmacology examines medicine use in human healthcare. Toxicology studies harmful effects of substances. Pharmacogenetics examines how genetic differences may influence responses to medicines.",
          keyTerms: [
            "Pharmacodynamics: Study of what medicines do to the body.",
            "Pharmacokinetics: Study of how the body processes medicines.",
            "Clinical pharmacology: Study of medicines in clinical practice and human healthcare.",
            "Toxicology: Study of harmful effects of substances.",
            "Pharmacogenetics: Study of genetic influences on medicine responses."
          ],
          example: "A researcher studying how the body processes a medicine is working within pharmacokinetics.",
          activity: "Write short notes on five branches of pharmacology.",
          questions: [
            {
              question: "What is pharmacodynamics?",
              answer: "The study of what medicines do to the body."
            },
            {
              question: "What is toxicology?",
              answer: "The study of harmful effects of substances."
            }
          ]
        },

        {
          title: "Lesson 3: Drug Classification",
          explanation: "Medicines can be classified according to their therapeutic purpose, chemical structure, mechanism of action, or legal category. Therapeutic classifications group medicines according to the conditions they are intended to address. Other classifications describe how medicines act on biological systems. Understanding classification helps healthcare professionals organize medicine information and communicate accurately. Classification alone does not determine whether a medicine is suitable for an individual.",
          keyTerms: [
            "Drug classification: Grouping medicines according to shared characteristics.",
            "Therapeutic class: Group of medicines with related treatment purposes.",
            "Chemical class: Group of substances with related chemical structures.",
            "Mechanism of action: Biological process through which a substance produces an effect.",
            "Prescription medicine: A medicine subject to authorized prescription requirements.",
            "Over-the-counter medicine: A medicine approved for supply without a prescription under applicable rules."
          ],
          example: "Medicines used for allergy-related conditions can be grouped into a therapeutic category.",
          activity: "Explain four ways medicines may be classified.",
          questions: [
            {
              question: "What is drug classification?",
              answer: "Grouping medicines according to shared characteristics."
            },
            {
              question: "What is a therapeutic class?",
              answer: "A group of medicines with related treatment purposes."
            }
          ]
        },

        {
          title: "Lesson 4: Pharmacokinetics - Absorption and Distribution",
          explanation: "Pharmacokinetics describes how the body processes a medicine. Absorption refers to the movement of a substance from its site of entry into the bloodstream. Distribution describes how it moves between the blood and different tissues. These processes are influenced by factors such as the medicine's properties, formulation, and individual biological differences. Understanding these concepts helps scientists evaluate medicine behaviour.",
          keyTerms: [
            "Absorption: Movement of a substance into the bloodstream.",
            "Distribution: Movement of a substance between blood and body tissues.",
            "Bioavailability: The proportion of an administered substance that reaches systemic circulation in an available form.",
            "Bloodstream: Circulating blood within the body.",
            "Tissue: A group of cells performing related functions."
          ],
          example: "Scientists compare different formulations to understand how their absorption characteristics differ.",
          activity: "Explain the difference between absorption and distribution.",
          questions: [
            {
              question: "What is absorption?",
              answer: "Movement of a substance from its entry site into the bloodstream."
            },
            {
              question: "What is distribution?",
              answer: "Movement of a substance between blood and body tissues."
            }
          ]
        },

        {
          title: "Lesson 5: Pharmacokinetics - Metabolism and Elimination",
          explanation: "Metabolism refers to the chemical transformation of medicines within the body. The liver is an important organ involved in the metabolism of many medicines, although other tissues may also contribute. Elimination is the removal of a medicine or its related substances from the body. The kidneys are important in eliminating many substances through urine. Differences in organ function can influence medicine behaviour and are considered by qualified healthcare professionals.",
          keyTerms: [
            "Metabolism: Chemical transformation of a substance within the body.",
            "Biotransformation: Conversion of a substance into another chemical form.",
            "Elimination: Removal of a substance from the body.",
            "Excretion: Removal of substances from the body.",
            "Liver: Organ involved in many metabolic processes.",
            "Kidneys: Organs that help filter blood and remove certain substances."
          ],
          example: "Pharmacology researchers study how liver and kidney function can influence the processing of medicines.",
          activity: "Describe the roles of the liver and kidneys in medicine processing.",
          questions: [
            {
              question: "What is metabolism?",
              answer: "Chemical transformation of a substance within the body."
            },
            {
              question: "Which organs are important in medicine metabolism and elimination?",
              answer: "The liver and kidneys."
            }
          ]
        },

        {
          title: "Lesson 6: Pharmacodynamics and Drug Receptors",
          explanation: "Pharmacodynamics examines how medicines produce effects in the body. Some medicines interact with specific biological targets called receptors. Other medicines act through enzymes, ion channels, transport systems, or other biological mechanisms. An agonist activates a receptor, while an antagonist blocks or reduces receptor activation. These concepts help explain how different medicines can produce different biological responses.",
          keyTerms: [
            "Receptor: Biological structure that can interact with specific substances.",
            "Agonist: Substance that activates a receptor.",
            "Antagonist: Substance that blocks or reduces receptor activation.",
            "Enzyme: Biological molecule that supports chemical reactions.",
            "Mechanism of action: Process through which a substance produces an effect.",
            "Biological response: Change produced in a living system."
          ],
          example: "Scientists study receptor interactions to understand why certain medicines produce particular effects.",
          activity: "Differentiate between an agonist and an antagonist using simple examples.",
          questions: [
            {
              question: "What is a receptor?",
              answer: "A biological structure that can interact with specific substances."
            },
            {
              question: "What is the difference between an agonist and an antagonist?",
              answer: "An agonist activates a receptor, while an antagonist blocks or reduces receptor activation."
            }
          ]
        },

        {
          title: "Lesson 7: Therapeutic Effects and Adverse Effects",
          explanation: "A therapeutic effect is an intended beneficial effect associated with a medicine. An adverse effect is an unwanted effect that may occur during medicine use. The nature and likelihood of effects depend on the medicine and individual circumstances. Pharmacological research evaluates both benefits and risks. Healthcare professionals use scientific evidence and patient information when making authorized decisions about medicine use.",
          keyTerms: [
            "Therapeutic effect: Intended beneficial effect of a medicine.",
            "Adverse effect: Unwanted effect associated with a medicine.",
            "Efficacy: Ability of an intervention to produce its intended effect under specified conditions.",
            "Safety profile: Available information about a product's safety characteristics.",
            "Benefit-risk balance: Assessment of expected benefits and possible risks."
          ],
          example: "A clinical research study evaluates both the intended effects and unwanted effects of a medicine.",
          activity: "Compare therapeutic effects and adverse effects in a short essay.",
          questions: [
            {
              question: "What is a therapeutic effect?",
              answer: "An intended beneficial effect of a medicine."
            },
            {
              question: "Why are adverse effects monitored?",
              answer: "To identify and manage possible medicine-related risks."
            }
          ]
        },

        {
          title: "Lesson 8: Drug Interactions and Professional Monitoring",
          explanation: "Drug interactions occur when one medicine or substance changes the effect of another. Interactions may also involve food, drinks, supplements, or biological conditions. Some interactions may increase unwanted effects, reduce expected effects, or change how substances are processed. Healthcare professionals review relevant medicine information and use approved references when assessing possible interactions. Students should never independently decide whether to combine medicines.",
          keyTerms: [
            "Drug interaction: An effect produced when substances influence one another.",
            "Pharmaceutical interaction: An interaction occurring between substances before administration.",
            "Pharmacokinetic interaction: An interaction affecting absorption, distribution, metabolism, or elimination.",
            "Pharmacodynamic interaction: An interaction affecting biological effects.",
            "Medicine review: Professional assessment of a person's medicines.",
            "Monitoring: Ongoing observation and assessment."
          ],
          example: "A pharmacist reviews a patient's medicine list using approved professional resources to identify possible interactions.",
          activity: "Explain three broad categories of interactions and why professional monitoring matters.",
          questions: [
            {
              question: "What is a drug interaction?",
              answer: "An effect produced when one medicine or substance influences another."
            },
            {
              question: "Why is professional medicine monitoring important?",
              answer: "It helps identify possible interactions, unwanted effects, and safety concerns."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "Define pharmacology.",
          answer: "The scientific study of medicines and their interactions with living organisms."
        },
        {
          question: "What is pharmacokinetics?",
          answer: "The study of how the body processes medicines."
        },
        {
          question: "What is pharmacodynamics?",
          answer: "The study of what medicines do to the body."
        },
        {
          question: "Mention four stages of pharmacokinetics.",
          answer: "Absorption, distribution, metabolism, and elimination."
        },
        {
          question: "Define absorption.",
          answer: "Movement of a substance from its entry site into the bloodstream."
        },
        {
          question: "What is metabolism?",
          answer: "Chemical transformation of a substance within the body."
        },
        {
          question: "What is a receptor?",
          answer: "A biological structure that interacts with specific substances."
        },
        {
          question: "Differentiate between an agonist and an antagonist.",
          answer: "An agonist activates a receptor, while an antagonist blocks or reduces receptor activation."
        },
        {
          question: "Define therapeutic effect.",
          answer: "An intended beneficial effect of a medicine."
        },
        {
          question: "Why should drug interactions be professionally assessed?",
          answer: "Because they may change medicine effects or increase safety risks."
        }
      ],

      summary: "Pharmacology is the scientific study of medicines and their interactions with living organisms. Its major concepts include pharmacokinetics, pharmacodynamics, drug classification, receptors, therapeutic effects, adverse effects, and medicine interactions. Understanding these foundations supports pharmaceutical research and responsible healthcare practice."
    },

    {
      id: "pharmacy-practice",
      title: "Pharmacy Practice",
      faculty: "Pharmacy",
      level: "Beginner",
      duration: "8 Lessons",

      description: "This course introduces the professional principles and responsibilities involved in pharmacy practice. Students learn about community and hospital pharmacy environments, prescription management concepts, patient communication, medicine information services, professional documentation, ethics, teamwork, and regulatory responsibilities. The course provides foundational academic knowledge and does not authorize independent pharmacy practice.",

      objectives: [
        "Explain the meaning and importance of pharmacy practice.",
        "Identify different pharmacy practice environments.",
        "Understand the general prescription management process.",
        "Explain the importance of patient communication.",
        "Understand professional medicine information services.",
        "Recognize the importance of pharmacy documentation.",
        "Understand professional ethics and confidentiality.",
        "Explain the role of teamwork in pharmacy practice."
      ],

      lessons: [
        {
          title: "Lesson 1: Introduction to Pharmacy Practice",
          explanation: "Pharmacy practice is the application of pharmaceutical knowledge and professional skills in healthcare settings. It focuses on supporting appropriate medicine use, protecting patients, providing reliable medicine information, and contributing to healthcare services. Pharmacy practice combines scientific knowledge, professional ethics, communication, and responsibility. It must be performed by appropriately qualified and authorized professionals.",
          keyTerms: [
            "Pharmacy practice: Professional application of pharmaceutical knowledge and skills.",
            "Pharmaceutical care: Professional activities intended to support appropriate medicine use and patient outcomes.",
            "Patient safety: Prevention and reduction of avoidable harm.",
            "Professional competence: Knowledge and skills required for professional responsibilities.",
            "Healthcare service: An organized activity that supports health."
          ],
          example: "A registered pharmacist provides medicine information and supports patient safety within an authorized healthcare setting.",
          activity: "Explain five important goals of pharmacy practice.",
          questions: [
            {
              question: "What is pharmacy practice?",
              answer: "The professional application of pharmaceutical knowledge and skills in healthcare settings."
            },
            {
              question: "What is the main concern of pharmacy practice?",
              answer: "Supporting appropriate medicine use and protecting patient safety."
            }
          ]
        },

        {
          title: "Lesson 2: Community and Hospital Pharmacy",
          explanation: "Community pharmacy provides pharmacy-related services to members of the public. These services may include authorized medicine supply, health education, and medicine information. Hospital pharmacy operates within hospitals and supports medicine management, healthcare teams, and patient care. Both settings require qualified personnel, proper documentation, professional communication, and compliance with applicable regulations.",
          keyTerms: [
            "Community pharmacy: Pharmacy services provided to the public.",
            "Hospital pharmacy: Pharmacy services provided within a hospital.",
            "Outpatient: A person receiving healthcare without being admitted to a hospital.",
            "Inpatient: A person admitted to a healthcare facility for treatment.",
            "Medicine management: Organized activities concerning medicine supply and use.",
            "Healthcare team: Professionals working together to support patient care."
          ],
          example: "A hospital pharmacist collaborates with other professionals to support medicine management for patients.",
          activity: "Compare community pharmacy and hospital pharmacy using six differences.",
          questions: [
            {
              question: "What is community pharmacy?",
              answer: "Pharmacy services provided to members of the public."
            },
            {
              question: "What is hospital pharmacy?",
              answer: "Pharmacy services provided within a hospital."
            }
          ]
        },

        {
          title: "Lesson 3: Prescription Management Principles",
          explanation: "Prescription management involves professional processes for receiving, reviewing, documenting, and handling authorized prescriptions. A prescription contains information about a patient's medicine-related care. Qualified professionals assess relevant details, identify possible concerns, and follow applicable legal and professional requirements. Any unclear or questionable information must be addressed through appropriate professional communication before proceeding.",
          keyTerms: [
            "Prescription: An authorized instruction concerning medicine treatment.",
            "Prescriber: A qualified professional authorized to prescribe within applicable regulations.",
            "Prescription review: Professional assessment of prescription information.",
            "Dispensing: Authorized professional process of supplying a medicine.",
            "Verification: Checking information for accuracy and completeness.",
            "Documentation: Recording relevant professional activities."
          ],
          example: "A pharmacist reviews an authorized prescription and communicates with the prescriber when clarification is required.",
          activity: "List six general responsibilities involved in professional prescription management.",
          questions: [
            {
              question: "What is a prescription?",
              answer: "An authorized instruction concerning medicine treatment."
            },
            {
              question: "Why is prescription review important?",
              answer: "It helps identify incomplete information and possible medicine-related concerns."
            }
          ]
        },

        {
          title: "Lesson 4: Patient Communication and Counselling",
          explanation: "Effective communication is an important part of pharmacy practice. Pharmacists communicate with patients to understand their concerns and provide clear, accurate, and approved medicine information. Good communication involves listening carefully, using understandable language, respecting cultural differences, and protecting privacy. Professional counselling must remain within the pharmacist's competence and applicable authorization.",
          keyTerms: [
            "Patient counselling: Professional communication that supports understanding of healthcare information.",
            "Active listening: Giving careful attention to another person's communication.",
            "Health literacy: Ability to access, understand, and use health information.",
            "Empathy: Understanding and respecting another person's experience.",
            "Confidentiality: Protection of private information.",
            "Communication barrier: A factor that makes communication difficult."
          ],
          example: "A pharmacist uses simple language to explain approved medicine information to a patient.",
          activity: "Write a short dialogue showing respectful communication between a pharmacist and a patient.",
          questions: [
            {
              question: "Why is communication important in pharmacy?",
              answer: "It helps patients understand health information and supports safe medicine use."
            },
            {
              question: "What is active listening?",
              answer: "Giving careful attention to another person's communication."
            }
          ]
        },

        {
          title: "Lesson 5: Medicine Information Services",
          explanation: "Medicine information services provide reliable and evidence-based information about pharmaceutical products. Such information may cover medicine identity, approved uses, warnings, contraindications, interactions, storage, and safety considerations. Pharmacists use recognized references and official product information to answer medicine-related questions. Information should be accurate, current, understandable, and appropriate to the person's needs.",
          keyTerms: [
            "Medicine information: Scientific and professional information about medicines.",
            "Evidence-based information: Information supported by reliable scientific evidence.",
            "Reference source: A recognized resource used to obtain information.",
            "Contraindication: A factor that makes a particular treatment inappropriate.",
            "Medicine interaction: An effect produced when substances influence one another.",
            "Product information: Official information describing a pharmaceutical product."
          ],
          example: "A pharmacist consults an approved medicine reference to answer a question about product storage requirements.",
          activity: "Identify five reliable sources of professional medicine information.",
          questions: [
            {
              question: "What is a medicine information service?",
              answer: "A professional service that provides reliable information about medicines."
            },
            {
              question: "Why should medicine information be evidence-based?",
              answer: "To improve accuracy and reduce the risk of misinformation."
            }
          ]
        },

        {
          title: "Lesson 6: Pharmacy Records and Documentation",
          explanation: "Documentation is essential in pharmacy practice because it creates an organized record of professional activities. Records may include authorized prescription information, medicine supply records, inventory information, safety reports, and relevant communication. Accurate records support continuity of care, accountability, legal compliance, and quality improvement. Confidential information must be protected and accessed only by authorized individuals.",
          keyTerms: [
            "Documentation: Recording relevant information in an organized manner.",
            "Patient record: Organized information concerning a patient's healthcare.",
            "Inventory record: Record of stock and product movement.",
            "Audit trail: Record showing important actions and changes.",
            "Accountability: Responsibility for professional actions.",
            "Data protection: Measures used to protect information from unauthorized access."
          ],
          example: "A pharmacy maintains accurate inventory records to support stock management and accountability.",
          activity: "Explain five reasons accurate pharmacy documentation is important.",
          questions: [
            {
              question: "What is pharmacy documentation?",
              answer: "The organized recording of relevant pharmacy activities and information."
            },
            {
              question: "Why must pharmacy records be protected?",
              answer: "To maintain confidentiality and prevent unauthorized access."
            }
          ]
        },

        {
          title: "Lesson 7: Professional Ethics and Legal Responsibilities",
          explanation: "Pharmacy professionals must follow ethical principles and applicable laws. Important responsibilities include honesty, confidentiality, respect, professional competence, accountability, and avoidance of discrimination. They must not exceed their professional authority or participate in unlawful medicine supply. Pharmacy regulations help protect the public by setting standards for professional registration, medicine quality, and pharmaceutical services.",
          keyTerms: [
            "Professional ethics: Moral principles guiding professional conduct.",
            "Confidentiality: Protection of private information.",
            "Accountability: Responsibility for actions and decisions.",
            "Professional registration: Official recognition of an eligible professional under applicable rules.",
            "Regulation: Rules governing professional or organizational activities.",
            "Scope of practice: Activities a professional is educated, qualified, and authorized to perform."
          ],
          example: "A pharmacist refuses to participate in an unauthorized medicine supply activity and follows applicable professional regulations.",
          activity: "Discuss six ethical principles that should guide pharmacy professionals.",
          questions: [
            {
              question: "What is professional ethics?",
              answer: "Moral principles that guide professional conduct."
            },
            {
              question: "What is scope of practice?",
              answer: "The activities a professional is educated, qualified, and authorized to perform."
            }
          ]
        },

        {
          title: "Lesson 8: Teamwork and the Future of Pharmacy",
          explanation: "Modern pharmacy practice depends on collaboration between pharmacists, doctors, nurses, laboratory scientists, public health professionals, and other healthcare workers. Teamwork supports communication, coordinated services, and patient safety. Technology is also changing pharmacy through electronic records, digital medicine information systems, inventory management, research tools, and telepharmacy services where permitted. Future pharmacy professionals will need scientific knowledge, digital skills, ethical judgement, and continuous learning.",
          keyTerms: [
            "Interprofessional collaboration: Cooperation between different healthcare professions.",
            "Telepharmacy: Delivery of pharmacy services through approved communication technologies.",
            "Digital health: Use of digital technology to support healthcare.",
            "Electronic health record: Digital record of relevant patient health information.",
            "Continuous professional development: Ongoing learning to maintain and improve professional competence.",
            "Innovation: Introduction of new or improved ideas and methods."
          ],
          example: "A healthcare team uses approved digital records to improve communication and coordination.",
          activity: "Write an essay explaining how technology may influence the future of pharmacy practice.",
          questions: [
            {
              question: "Why is teamwork important in pharmacy practice?",
              answer: "It supports coordinated healthcare services and patient safety."
            },
            {
              question: "What is telepharmacy?",
              answer: "Delivery of pharmacy services through approved communication technologies."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "Define pharmacy practice.",
          answer: "The professional application of pharmaceutical knowledge and skills in healthcare settings."
        },
        {
          question: "Mention two pharmacy practice environments.",
          answer: "Community pharmacy and hospital pharmacy."
        },
        {
          question: "What is prescription management?",
          answer: "Professional processes for receiving, reviewing, documenting, and handling authorized prescriptions."
        },
        {
          question: "Why is patient communication important?",
          answer: "It helps patients understand health information and supports safe medicine use."
        },
        {
          question: "What is evidence-based medicine information?",
          answer: "Information supported by reliable scientific evidence."
        },
        {
          question: "State three benefits of pharmacy documentation.",
          answer: "Accountability, continuity of care, and legal compliance."
        },
        {
          question: "Define confidentiality.",
          answer: "Protection of private information."
        },
        {
          question: "What is scope of practice?",
          answer: "Activities a professional is educated, qualified, and authorized to perform."
        },
        {
          question: "Explain interprofessional collaboration.",
          answer: "Cooperation between different healthcare professions."
        },
        {
          question: "What is telepharmacy?",
          answer: "Delivery of pharmacy services through approved communication technologies."
        }
      ],

      summary: "Pharmacy practice applies pharmaceutical knowledge in community, hospital, and other healthcare environments. It involves prescription management, patient communication, medicine information, documentation, professional ethics, and teamwork. Responsible pharmacy practice requires appropriate qualifications, registration, authorization, and compliance with applicable regulations."
    }

    {
      id: "introduction-to-economics",
      title: "Introduction to Economics",
      faculty: "Economics",
      level: "Beginner",
      duration: "7 Lessons",

      description: "This course introduces the fundamental principles of economics and how individuals, businesses, governments, and societies make decisions about limited resources. Students explore scarcity, choice, opportunity cost, economic systems, production, consumption, distribution, and the role of economics in everyday life.",

      objectives: [
        "Define economics and explain its importance.",
        "Understand scarcity and choice.",
        "Explain opportunity cost.",
        "Identify the basic economic activities.",
        "Understand the factors of production.",
        "Recognize different economic systems.",
        "Explain the importance of economics in society."
      ],

      lessons: [
        {
          title: "Lesson 1: Meaning and Importance of Economics",
          explanation: "Economics is a social science that studies how people and societies use limited resources to satisfy their needs and wants. It examines how individuals make decisions, how businesses produce goods and services, and how governments manage economic activities. Economics helps people understand prices, employment, production, income, markets, and the distribution of resources.",
          keyTerms: [
            "Economics: Study of how limited resources are used to satisfy needs and wants.",
            "Resources: Inputs used to produce goods and services.",
            "Goods: Physical products that satisfy human needs or wants.",
            "Services: Activities performed to satisfy people's needs or wants.",
            "Economy: System through which a society produces, distributes, and consumes goods and services."
          ],
          example: "A family decides how to divide its monthly income among food, education, transportation, and savings.",
          activity: "Explain five reasons economics is important to individuals and society.",
          questions: [
            {
              question: "What is economics?",
              answer: "The study of how limited resources are used to satisfy human needs and wants."
            },
            {
              question: "What is an economy?",
              answer: "A system through which society produces, distributes, and consumes goods and services."
            }
          ]
        },

        {
          title: "Lesson 2: Human Needs, Wants, and Scarcity",
          explanation: "Human needs are basic requirements for living, such as food, water, shelter, and clothing. Wants are things people desire to improve their comfort or satisfaction. Scarcity occurs because resources are limited while human wants are many. Since resources cannot satisfy every want at the same time, individuals and societies must make choices about how to use them.",
          keyTerms: [
            "Needs: Basic requirements necessary for human life.",
            "Wants: Things people desire beyond their basic needs.",
            "Scarcity: Condition in which resources are limited compared with wants.",
            "Choice: Selection between available alternatives.",
            "Resource allocation: Distribution of available resources among different uses."
          ],
          example: "A student with limited money may choose between buying a textbook and purchasing entertainment.",
          activity: "List ten human needs and ten wants, then explain the difference.",
          questions: [
            {
              question: "What is scarcity?",
              answer: "A condition in which resources are limited compared with human wants."
            },
            {
              question: "What is the difference between needs and wants?",
              answer: "Needs are basic requirements, while wants are things people desire beyond basic requirements."
            }
          ]
        },

        {
          title: "Lesson 3: Opportunity Cost and Decision Making",
          explanation: "Opportunity cost is the value of the next best alternative given up when a choice is made. Every economic decision involves selecting one option instead of another. Understanding opportunity cost helps individuals, businesses, and governments make better decisions about limited resources. It is not necessarily measured only in money; it can also involve time, effort, or other benefits.",
          keyTerms: [
            "Opportunity cost: Value of the next best alternative sacrificed.",
            "Decision making: Process of choosing between alternatives.",
            "Alternative: Another available option.",
            "Trade-off: Giving up one benefit to obtain another.",
            "Economic choice: Selection involving the use of limited resources."
          ],
          example: "If a student spends two hours studying instead of working, the opportunity cost may be the income that could have been earned during that time.",
          activity: "Give five examples of opportunity cost from everyday life.",
          questions: [
            {
              question: "What is opportunity cost?",
              answer: "The value of the next best alternative given up when a choice is made."
            },
            {
              question: "Why is opportunity cost important?",
              answer: "It helps people understand what they sacrifice when making decisions."
            }
          ]
        },

        {
          title: "Lesson 4: Factors of Production",
          explanation: "Factors of production are the resources used to produce goods and services. The traditional factors are land, labour, capital, and entrepreneurship. Land includes natural resources. Labour refers to human effort. Capital includes man-made resources used in production, such as machinery and equipment. Entrepreneurship involves organizing resources, making business decisions, and taking business risks.",
          keyTerms: [
            "Land: Natural resources used in production.",
            "Labour: Human physical and mental effort used in production.",
            "Capital: Man-made resources used to produce goods and services.",
            "Entrepreneurship: Organizing productive resources and managing business activities.",
            "Production: Process of creating goods and services."
          ],
          example: "A bakery uses land for its premises, labour from workers, capital equipment, and entrepreneurship to produce bread.",
          activity: "Identify the four factors of production in a farming business and a bakery.",
          questions: [
            {
              question: "Mention the four factors of production.",
              answer: "Land, labour, capital, and entrepreneurship."
            },
            {
              question: "What is labour?",
              answer: "Human physical and mental effort used in production."
            }
          ]
        },

        {
          title: "Lesson 5: Production, Distribution, and Consumption",
          explanation: "Production is the creation of goods and services. Distribution concerns how goods, services, and income move among people and businesses. Consumption is the use of goods and services to satisfy human needs and wants. These activities are connected and form important parts of economic life. For example, farmers produce food, distributors transport it, and consumers purchase and use it.",
          keyTerms: [
            "Production: Creation of goods and services.",
            "Distribution: Process of sharing or delivering goods, services, and income.",
            "Consumption: Use of goods and services.",
            "Producer: Person or organization that creates goods or services.",
            "Consumer: Person or organization that uses goods or services.",
            "Supply chain: Network involved in producing and delivering a product."
          ],
          example: "A farmer grows tomatoes, a trader transports them to a market, and households purchase them for consumption.",
          activity: "Describe how production, distribution, and consumption are connected in the food industry.",
          questions: [
            {
              question: "What is production?",
              answer: "The creation of goods and services."
            },
            {
              question: "What is consumption?",
              answer: "The use of goods and services to satisfy needs and wants."
            }
          ]
        },

        {
          title: "Lesson 6: Economic Systems",
          explanation: "An economic system is the way a society organizes the production, distribution, and consumption of goods and services. Major types include market, command, and mixed economic systems. A market economy relies heavily on decisions made by consumers and businesses. A command economy involves significant government direction. A mixed economy combines market activities with government involvement. Real economies may contain features of more than one system.",
          keyTerms: [
            "Economic system: Arrangement for organizing economic activities.",
            "Market economy: System in which market decisions play a major role.",
            "Command economy: System involving substantial government direction.",
            "Mixed economy: System combining market activities and government involvement.",
            "Private sector: Businesses and organizations not directly owned by government.",
            "Public sector: Government-owned or government-controlled organizations and services."
          ],
          example: "A country may allow private businesses to operate while government provides public education and healthcare services.",
          activity: "Compare market, command, and mixed economic systems.",
          questions: [
            {
              question: "What is an economic system?",
              answer: "The arrangement through which a society organizes economic activities."
            },
            {
              question: "What is a mixed economy?",
              answer: "An economy that combines market activities with government involvement."
            }
          ]
        },

        {
          title: "Lesson 7: Economics in Everyday Life and National Development",
          explanation: "Economics affects everyday decisions, including spending, saving, employment, business investment, and education. At the national level, economic policies influence production, infrastructure, trade, employment, prices, and public services. Understanding economics helps citizens evaluate economic issues and make informed decisions. It also helps governments and businesses plan for sustainable development and better resource allocation.",
          keyTerms: [
            "Economic growth: Increase in the production of goods and services over time.",
            "Development: Improvement in economic and social well-being.",
            "Employment: Engagement in productive work.",
            "Investment: Use of resources to create future benefits.",
            "Savings: Income not immediately spent on consumption.",
            "Economic policy: Decisions and measures used to influence economic activities."
          ],
          example: "Government investment in roads and electricity can support businesses and improve economic activity.",
          activity: "Write an essay explaining how economics can contribute to the development of Nigeria.",
          questions: [
            {
              question: "What is economic growth?",
              answer: "An increase in the production of goods and services over time."
            },
            {
              question: "How can economics support national development?",
              answer: "It helps improve resource allocation, production, employment, investment, and public policy."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "Define economics.",
          answer: "The study of how limited resources are used to satisfy human needs and wants."
        },
        {
          question: "What is scarcity?",
          answer: "A condition in which resources are limited compared with human wants."
        },
        {
          question: "Differentiate between needs and wants.",
          answer: "Needs are basic requirements, while wants are things people desire beyond basic requirements."
        },
        {
          question: "Define opportunity cost.",
          answer: "The value of the next best alternative given up when a choice is made."
        },
        {
          question: "Mention the four factors of production.",
          answer: "Land, labour, capital, and entrepreneurship."
        },
        {
          question: "What is production?",
          answer: "The creation of goods and services."
        },
        {
          question: "Define consumption.",
          answer: "The use of goods and services to satisfy human needs and wants."
        },
        {
          question: "Mention three major types of economic systems.",
          answer: "Market, command, and mixed economic systems."
        },
        {
          question: "What is economic growth?",
          answer: "An increase in the production of goods and services over time."
        },
        {
          question: "Explain one way economics contributes to national development.",
          answer: "It supports better resource allocation, employment, investment, and economic planning."
        }
      ],

      summary: "Economics studies how individuals and societies make choices about limited resources. Its basic concepts include needs, wants, scarcity, opportunity cost, factors of production, production, distribution, consumption, and economic systems. Understanding these principles helps individuals, businesses, and governments make informed economic decisions."
    },

    {
      id: "microeconomics",
      title: "Microeconomics",
      faculty: "Economics",
      level: "Beginner",
      duration: "8 Lessons",

      description: "This course introduces microeconomics, the branch of economics that studies the decisions and behaviour of individual consumers, households, businesses, and specific markets. Students explore demand, supply, market equilibrium, elasticity, consumer behaviour, production costs, market structures, and price determination.",

      objectives: [
        "Define microeconomics and explain its importance.",
        "Understand the law of demand.",
        "Understand the law of supply.",
        "Explain market equilibrium.",
        "Understand price and income elasticity.",
        "Explain consumer behaviour and utility.",
        "Identify basic production costs.",
        "Understand different market structures."
      ],

      lessons: [
        {
          title: "Lesson 1: Introduction to Microeconomics",
          explanation: "Microeconomics is the branch of economics that studies how individual economic units make decisions. These units include consumers, households, workers, businesses, and individual markets. It examines how prices are determined, how resources are allocated, and how buyers and sellers interact. Microeconomics helps explain everyday decisions such as what to buy, what to produce, and how much to charge.",
          keyTerms: [
            "Microeconomics: Study of individual economic units and markets.",
            "Consumer: Person who purchases or uses goods and services.",
            "Producer: Person or organization that produces goods or services.",
            "Market: Arrangement through which buyers and sellers interact.",
            "Price: Amount of money paid for a good or service."
          ],
          example: "A bakery decides how many loaves of bread to produce based on customer demand and production costs.",
          activity: "Explain five ways microeconomics affects individuals and businesses.",
          questions: [
            {
              question: "What is microeconomics?",
              answer: "The study of individual economic units and specific markets."
            },
            {
              question: "Mention three units studied in microeconomics.",
              answer: "Consumers, households, and businesses."
            }
          ]
        },

        {
          title: "Lesson 2: The Law of Demand",
          explanation: "Demand refers to the quantity of a good or service consumers are willing and able to purchase at different prices during a particular period. The law of demand states that, other things remaining equal, quantity demanded generally decreases when price increases and increases when price decreases. This describes an inverse relationship between price and quantity demanded. Income, preferences, population, and prices of related goods can also influence demand.",
          keyTerms: [
            "Demand: Quantity consumers are willing and able to purchase.",
            "Quantity demanded: Amount buyers purchase at a particular price.",
            "Law of demand: Principle describing the usual inverse relationship between price and quantity demanded.",
            "Substitute goods: Goods that can serve similar purposes.",
            "Complementary goods: Goods commonly used together.",
            "Demand schedule: Table showing quantities demanded at different prices."
          ],
          example: "If the price of a particular bread product falls, more customers may be willing and able to purchase it, other things remaining equal.",
          activity: "Create a demand schedule showing five different prices and corresponding quantities demanded for a fictional product.",
          questions: [
            {
              question: "What is demand?",
              answer: "The quantity of a good or service consumers are willing and able to purchase."
            },
            {
              question: "State the law of demand.",
              answer: "Other things remaining equal, quantity demanded generally decreases when price increases and increases when price decreases."
            }
          ]
        },

        {
          title: "Lesson 3: The Law of Supply",
          explanation: "Supply refers to the quantity of a good or service producers are willing and able to offer for sale at different prices during a particular period. The law of supply states that, other things remaining equal, quantity supplied generally increases when price increases and decreases when price decreases. Production costs, technology, taxes, weather, and the number of sellers can also influence supply.",
          keyTerms: [
            "Supply: Quantity producers are willing and able to offer for sale.",
            "Quantity supplied: Amount offered for sale at a particular price.",
            "Law of supply: Principle describing the usual positive relationship between price and quantity supplied.",
            "Production cost: Cost of producing goods or services.",
            "Technology: Methods and tools used in production.",
            "Supply schedule: Table showing quantities supplied at different prices."
          ],
          example: "If the selling price of a product increases, producers may become willing to offer more of it for sale, other things remaining equal.",
          activity: "Prepare a supply schedule for a fictional product using five different prices.",
          questions: [
            {
              question: "What is supply?",
              answer: "The quantity producers are willing and able to offer for sale."
            },
            {
              question: "State the law of supply.",
              answer: "Other things remaining equal, quantity supplied generally increases when price increases."
            }
          ]
        },

        {
          title: "Lesson 4: Market Equilibrium and Price Determination",
          explanation: "Market equilibrium occurs when quantity demanded equals quantity supplied at a particular price. The corresponding price is called the equilibrium price, while the matching quantity is the equilibrium quantity. If price is above equilibrium, a surplus may occur because supply exceeds demand. If price is below equilibrium, a shortage may occur because demand exceeds supply. Changes in demand or supply can lead to a new equilibrium.",
          keyTerms: [
            "Market equilibrium: Situation where quantity demanded equals quantity supplied.",
            "Equilibrium price: Price at which demand equals supply.",
            "Equilibrium quantity: Quantity exchanged at equilibrium.",
            "Surplus: Situation where quantity supplied exceeds quantity demanded.",
            "Shortage: Situation where quantity demanded exceeds quantity supplied.",
            "Price mechanism: Process through which market prices help coordinate decisions."
          ],
          example: "A market may reach equilibrium when sellers offer the same quantity that buyers are willing and able to purchase.",
          activity: "Draw a demand and supply diagram and identify the equilibrium point.",
          questions: [
            {
              question: "What is market equilibrium?",
              answer: "The situation where quantity demanded equals quantity supplied."
            },
            {
              question: "What is a shortage?",
              answer: "A situation where quantity demanded exceeds quantity supplied."
            }
          ]
        },

        {
          title: "Lesson 5: Elasticity of Demand and Supply",
          explanation: "Elasticity measures how strongly one economic variable responds to a change in another. Price elasticity of demand measures how responsive quantity demanded is to a change in price. Price elasticity of supply measures how responsive quantity supplied is to a change in price. Demand or supply may be described as elastic, inelastic, or unit elastic depending on the size of the response. Income and the availability of substitutes can influence demand elasticity.",
          keyTerms: [
            "Elasticity: Measure of responsiveness between economic variables.",
            "Price elasticity of demand: Responsiveness of quantity demanded to price changes.",
            "Price elasticity of supply: Responsiveness of quantity supplied to price changes.",
            "Elastic demand: Demand with a proportionally larger response to a price change.",
            "Inelastic demand: Demand with a proportionally smaller response to a price change.",
            "Unit elastic: Situation where the proportional response is equal to the proportional change."
          ],
          example: "Consumers may respond strongly to a price increase for a product that has many close substitutes.",
          activity: "Explain five factors that may influence price elasticity of demand.",
          questions: [
            {
              question: "What is elasticity?",
              answer: "A measure of how responsive one economic variable is to a change in another."
            },
            {
              question: "What is inelastic demand?",
              answer: "Demand that responds proportionally less to a price change."
            }
          ]
        },

        {
          title: "Lesson 6: Consumer Behaviour and Utility",
          explanation: "Consumer behaviour studies how individuals make purchasing decisions to satisfy their needs and wants. Utility refers to the satisfaction or benefit a consumer receives from consuming a good or service. Consumers make choices based on income, preferences, prices, and available alternatives. The concept of diminishing marginal utility suggests that additional units of a good may provide progressively smaller additional satisfaction, other things remaining equal.",
          keyTerms: [
            "Consumer behaviour: Study of how consumers make purchasing decisions.",
            "Utility: Satisfaction or benefit received from consumption.",
            "Total utility: Overall satisfaction from consuming a quantity of a good.",
            "Marginal utility: Additional satisfaction from consuming one more unit.",
            "Consumer choice: Selection among available goods and services.",
            "Budget constraint: Limitation imposed by available income and prices."
          ],
          example: "A person may enjoy the first cup of a drink more than the fifth cup consumed during the same period.",
          activity: "Explain the difference between total utility and marginal utility.",
          questions: [
            {
              question: "What is utility?",
              answer: "The satisfaction or benefit received from consuming a good or service."
            },
            {
              question: "Define marginal utility.",
              answer: "The additional satisfaction received from consuming one more unit."
            }
          ]
        },

        {
          title: "Lesson 7: Production and Cost of Production",
          explanation: "Production is the process through which businesses transform resources into goods and services. Production costs are the expenses incurred in this process. Fixed costs do not normally change with the quantity produced within a relevant period, while variable costs change with output. Total cost is the sum of fixed and variable costs. Understanding production and costs helps businesses plan operations and evaluate performance.",
          keyTerms: [
            "Production: Creation of goods and services.",
            "Fixed cost: Cost that remains unchanged with output within a relevant period.",
            "Variable cost: Cost that changes with output.",
            "Total cost: Sum of fixed and variable costs.",
            "Average cost: Total cost divided by quantity produced.",
            "Marginal cost: Additional cost of producing one more unit."
          ],
          example: "A bakery may pay regular rent as a fixed cost while flour expenses change according to production volume.",
          activity: "Classify ten fictional business expenses into fixed and variable costs.",
          questions: [
            {
              question: "What is a fixed cost?",
              answer: "A cost that remains unchanged with output within a relevant period."
            },
            {
              question: "How is total cost calculated?",
              answer: "Total cost equals fixed cost plus variable cost."
            }
          ]
        },

        {
          title: "Lesson 8: Market Structures",
          explanation: "Market structure describes the characteristics of a market, including the number of sellers, product differences, entry barriers, and competition. Perfect competition involves many buyers and sellers dealing with similar products. Monopoly involves a single dominant supplier without close substitutes. Monopolistic competition includes many firms offering differentiated products. Oligopoly involves a small number of major firms whose decisions may influence one another.",
          keyTerms: [
            "Market structure: Organization and competitive characteristics of a market.",
            "Perfect competition: Market structure with many buyers and sellers and similar products.",
            "Monopoly: Market structure dominated by one supplier.",
            "Monopolistic competition: Market with many firms selling differentiated products.",
            "Oligopoly: Market dominated by a small number of major firms.",
            "Barrier to entry: Factor that makes entering a market difficult."
          ],
          example: "A market with several major telecommunications providers may have characteristics of an oligopoly.",
          activity: "Compare perfect competition, monopoly, monopolistic competition, and oligopoly.",
          questions: [
            {
              question: "What is a monopoly?",
              answer: "A market structure dominated by one supplier."
            },
            {
              question: "What is an oligopoly?",
              answer: "A market structure dominated by a small number of major firms."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "Define microeconomics.",
          answer: "The study of individual economic units and specific markets."
        },
        {
          question: "State the law of demand.",
          answer: "Other things remaining equal, quantity demanded generally decreases when price increases."
        },
        {
          question: "State the law of supply.",
          answer: "Other things remaining equal, quantity supplied generally increases when price increases."
        },
        {
          question: "What is market equilibrium?",
          answer: "The situation where quantity demanded equals quantity supplied."
        },
        {
          question: "Define shortage.",
          answer: "A situation where quantity demanded exceeds quantity supplied."
        },
        {
          question: "What is elasticity?",
          answer: "A measure of responsiveness between economic variables."
        },
        {
          question: "Define utility.",
          answer: "The satisfaction or benefit received from consuming a good or service."
        },
        {
          question: "Differentiate between fixed and variable costs.",
          answer: "Fixed costs remain unchanged with output within a relevant period, while variable costs change with output."
        },
        {
          question: "What is a monopoly?",
          answer: "A market structure dominated by one supplier."
        },
        {
          question: "Mention four major market structures.",
          answer: "Perfect competition, monopoly, monopolistic competition, and oligopoly."
        }
      ],

      summary: "Microeconomics studies the decisions of consumers, households, businesses, and individual markets. Its major topics include demand, supply, equilibrium, elasticity, utility, production costs, and market structures. These concepts help explain how prices are formed and how resources are allocated within markets."
    },

    {
      id: "macroeconomics",
      title: "Macroeconomics",
      faculty: "Economics",
      level: "Beginner",
      duration: "8 Lessons",

      description: "This course introduces macroeconomics, the branch of economics that studies the economy as a whole. Students learn about national income, gross domestic product, inflation, unemployment, economic growth, fiscal policy, monetary policy, and international trade. The course explains how governments and central banks influence economic activities.",

      objectives: [
        "Define macroeconomics and explain its importance.",
        "Understand national income and GDP.",
        "Explain inflation and its effects.",
        "Understand unemployment and its causes.",
        "Identify factors that influence economic growth.",
        "Understand fiscal policy.",
        "Understand monetary policy.",
        "Explain international trade and exchange rates."
      ],

      lessons: [
        {
          title: "Lesson 1: Introduction to Macroeconomics",
          explanation: "Macroeconomics is the branch of economics that studies the economy as a whole rather than individual consumers or businesses. It examines national production, employment, inflation, economic growth, government spending, and international trade. Governments use macroeconomic information to understand economic conditions and develop policies that promote stability and development.",
          keyTerms: [
            "Macroeconomics: Study of the economy as a whole.",
            "National economy: Economic activities within a country.",
            "Economic growth: Increase in the production of goods and services over time.",
            "Inflation: General increase in the prices of goods and services.",
            "Unemployment: Situation where people willing and able to work cannot find jobs."
          ],
          example: "When economists study Nigeria's overall inflation rate, national output, and unemployment, they are studying macroeconomics.",
          activity: "Explain five economic issues that affect an entire country.",
          questions: [
            {
              question: "What is macroeconomics?",
              answer: "The study of the economy as a whole."
            },
            {
              question: "Mention three topics studied in macroeconomics.",
              answer: "Inflation, unemployment, and economic growth."
            }
          ]
        },

        {
          title: "Lesson 2: National Income and Gross Domestic Product",
          explanation: "National income refers to the income earned by individuals and businesses through economic activities in an economy, depending on the measurement used. Gross Domestic Product (GDP) is the total monetary value of final goods and services produced within a country's borders during a particular period. GDP can be measured using the production, income, or expenditure approach. GDP helps economists assess economic activity, but it does not show how income is distributed or fully measure people's quality of life.",
          keyTerms: [
            "National income: Income generated through economic activities in an economy.",
            "GDP: Monetary value of final goods and services produced within a country during a period.",
            "Final goods: Goods purchased for final use rather than further production.",
            "Nominal GDP: GDP measured using current prices.",
            "Real GDP: GDP adjusted for changes in prices.",
            "Per capita GDP: GDP divided by the population."
          ],
          example: "If Nigeria produces more final goods and services within a year than in the previous year, its real GDP may increase.",
          activity: "Explain three ways GDP can be measured.",
          questions: [
            {
              question: "What does GDP measure?",
              answer: "The monetary value of final goods and services produced within a country's borders during a period."
            },
            {
              question: "What is the difference between nominal GDP and real GDP?",
              answer: "Nominal GDP uses current prices, while real GDP adjusts for changes in prices."
            }
          ]
        },

        {
          title: "Lesson 3: Inflation and Price Stability",
          explanation: "Inflation is a sustained increase in the general price level of goods and services over time. When inflation occurs, the purchasing power of money generally falls. Demand-pull inflation can occur when total demand grows faster than the economy's ability to supply goods and services. Cost-push inflation can occur when production costs increase and businesses pass some of those costs to consumers. Governments and central banks may use different policies to manage inflation.",
          keyTerms: [
            "Inflation: Sustained increase in the general price level.",
            "Purchasing power: Amount of goods and services money can buy.",
            "Demand-pull inflation: Inflation caused by strong overall demand.",
            "Cost-push inflation: Inflation caused by rising production costs.",
            "Deflation: Sustained decrease in the general price level.",
            "Price stability: A situation where prices remain relatively stable."
          ],
          example: "If transport, food, and housing prices generally rise over time, households may find that the same amount of money buys fewer goods and services.",
          activity: "Identify five ways inflation can affect households and businesses.",
          questions: [
            {
              question: "What is inflation?",
              answer: "A sustained increase in the general price level of goods and services."
            },
            {
              question: "What happens to purchasing power when prices rise faster than income?",
              answer: "Purchasing power decreases."
            }
          ]
        },

        {
          title: "Lesson 4: Unemployment and Employment",
          explanation: "Unemployment occurs when people who are available for work and actively seeking employment cannot find jobs. Economists distinguish between different forms of unemployment. Frictional unemployment occurs when people are temporarily between jobs. Structural unemployment happens when workers' skills do not match available jobs. Cyclical unemployment is associated with economic downturns. Reducing unemployment requires education, skills development, investment, and a favourable business environment.",
          keyTerms: [
            "Unemployment: Situation where people available for and seeking work cannot find jobs.",
            "Labour force: People who are employed or actively seeking employment.",
            "Frictional unemployment: Temporary unemployment while changing jobs.",
            "Structural unemployment: Unemployment caused by a mismatch between skills and available jobs.",
            "Cyclical unemployment: Unemployment associated with changes in economic activity.",
            "Employment: Work performed in exchange for income or other benefits."
          ],
          example: "A graduate who is actively searching for a suitable job but has not found one may be counted as unemployed under the relevant labour-force definition.",
          activity: "Describe four possible causes of unemployment in a developing economy.",
          questions: [
            {
              question: "What is unemployment?",
              answer: "A situation where people available for and seeking work cannot find jobs."
            },
            {
              question: "What is structural unemployment?",
              answer: "Unemployment caused by a mismatch between workers' skills and available jobs."
            }
          ]
        },

        {
          title: "Lesson 5: Economic Growth and Development",
          explanation: "Economic growth refers to an increase in the quantity of goods and services produced by an economy over time, commonly measured using real GDP. Economic development is broader because it includes improvements in living standards, education, healthcare, infrastructure, opportunities, and general welfare. A country may experience economic growth without all citizens benefiting equally. Sustainable development considers the needs of present and future generations.",
          keyTerms: [
            "Economic growth: Increase in real national output over time.",
            "Economic development: Improvement in economic and social well-being.",
            "Human capital: Knowledge, skills, and abilities of people.",
            "Infrastructure: Essential facilities such as roads, electricity, and water systems.",
            "Productivity: Output produced relative to inputs used.",
            "Sustainable development: Development that considers present and future needs."
          ],
          example: "Building reliable electricity infrastructure can help factories produce more goods and create employment opportunities.",
          activity: "Explain five factors that can promote economic growth in Nigeria.",
          questions: [
            {
              question: "What is economic growth?",
              answer: "An increase in real national output over time."
            },
            {
              question: "How is economic development different from economic growth?",
              answer: "Economic development includes wider improvements in living standards and social well-being."
            }
          ]
        },

        {
          title: "Lesson 6: Fiscal Policy and Government Spending",
          explanation: "Fiscal policy refers to the use of government taxation and spending to influence economic activity. During an economic slowdown, a government may increase spending or reduce taxes to support demand. During periods of excessive demand, it may reduce spending or increase taxes. Fiscal policy can support infrastructure, education, healthcare, employment, and public services. However, governments must also consider budget deficits and public debt.",
          keyTerms: [
            "Fiscal policy: Government use of taxation and spending to influence the economy.",
            "Taxation: Compulsory payments collected by government under the law.",
            "Government expenditure: Money spent by government on public services and other activities.",
            "Budget: Financial plan showing expected revenue and expenditure.",
            "Budget deficit: Situation where government expenditure exceeds revenue.",
            "Budget surplus: Situation where government revenue exceeds expenditure."
          ],
          example: "A government may invest in road construction to improve transportation and support economic activity.",
          activity: "Prepare a simple imaginary government budget with revenue and expenditure categories.",
          questions: [
            {
              question: "What is fiscal policy?",
              answer: "The use of government taxation and spending to influence economic activity."
            },
            {
              question: "What is a budget deficit?",
              answer: "A situation where government expenditure exceeds revenue."
            }
          ]
        },

        {
          title: "Lesson 7: Monetary Policy and the Central Bank",
          explanation: "Monetary policy refers to actions taken by a country's central bank to influence money supply, credit conditions, and interest rates. Its objectives may include price stability, financial stability, and support for sustainable economic activity. Central banks may change policy interest rates, conduct open market operations, or adjust reserve requirements. In Nigeria, the Central Bank of Nigeria (CBN) is responsible for monetary policy.",
          keyTerms: [
            "Monetary policy: Central bank actions that influence money and credit conditions.",
            "Central bank: Institution responsible for managing a country's monetary system.",
            "Interest rate: Cost of borrowing money or return on savings.",
            "Money supply: Total amount of money available in an economy under a chosen definition.",
            "Reserve requirement: Minimum reserves banks are required to hold under applicable rules.",
            "Open market operations: Central bank purchases or sales of financial securities to influence liquidity."
          ],
          example: "A central bank may increase its policy interest rate to help reduce inflationary pressure.",
          activity: "Explain three tools that central banks may use to influence monetary conditions.",
          questions: [
            {
              question: "What is monetary policy?",
              answer: "Central bank actions that influence money supply, credit conditions, and interest rates."
            },
            {
              question: "Which institution manages monetary policy in Nigeria?",
              answer: "The Central Bank of Nigeria."
            }
          ]
        },

        {
          title: "Lesson 8: International Trade and Exchange Rates",
          explanation: "International trade involves the exchange of goods and services between countries. Exports are goods and services sold to other countries, while imports are goods and services purchased from other countries. Countries trade because they have different resources, skills, technologies, and production costs. An exchange rate is the price of one currency expressed in another currency. Changes in exchange rates can influence import prices, export competitiveness, and international payments.",
          keyTerms: [
            "International trade: Exchange of goods and services between countries.",
            "Export: Good or service sold to another country.",
            "Import: Good or service purchased from another country.",
            "Exchange rate: Price of one currency in terms of another.",
            "Trade balance: Difference between the value of exports and imports of goods.",
            "Foreign exchange: Currencies used in international transactions."
          ],
          example: "A Nigerian business importing machinery from another country may need foreign currency to pay its supplier.",
          activity: "List five goods Nigeria exports and five goods it imports, using reliable information.",
          questions: [
            {
              question: "What is an export?",
              answer: "A good or service sold to another country."
            },
            {
              question: "What is an exchange rate?",
              answer: "The price of one currency expressed in another currency."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "Define macroeconomics.",
          answer: "The study of the economy as a whole."
        },
        {
          question: "What does GDP measure?",
          answer: "The monetary value of final goods and services produced within a country during a period."
        },
        {
          question: "Define inflation.",
          answer: "A sustained increase in the general price level."
        },
        {
          question: "What is unemployment?",
          answer: "A situation where people available for and seeking work cannot find jobs."
        },
        {
          question: "Differentiate between economic growth and development.",
          answer: "Growth is an increase in real output, while development includes wider improvements in living standards and social well-being."
        },
        {
          question: "What is fiscal policy?",
          answer: "Government use of taxation and spending to influence economic activity."
        },
        {
          question: "What is monetary policy?",
          answer: "Central bank actions that influence money supply, credit conditions, and interest rates."
        },
        {
          question: "Which institution manages monetary policy in Nigeria?",
          answer: "The Central Bank of Nigeria."
        },
        {
          question: "Differentiate between imports and exports.",
          answer: "Imports are goods and services purchased from other countries, while exports are sold to other countries."
        },
        {
          question: "What is an exchange rate?",
          answer: "The price of one currency expressed in another currency."
        }
      ],

      summary: "Macroeconomics examines the performance of the entire economy. It covers national income, GDP, inflation, unemployment, economic growth, fiscal policy, monetary policy, and international trade. These concepts help explain how economic conditions change and how governments and central banks respond to national economic challenges."
    },

    {
      id: "business-economics",
      title: "Business Economics",
      faculty: "Economics",
      level: "Beginner",
      duration: "8 Lessons",

      description: "This course introduces business economics and explains how economic principles help businesses make better decisions. Students learn about business objectives, demand forecasting, pricing decisions, production planning, cost analysis, competition, profit management, and business risk. Practical examples show how businesses use economic information to improve efficiency and sustainability.",

      objectives: [
        "Define business economics and explain its importance.",
        "Understand business objectives and decision-making.",
        "Explain demand forecasting.",
        "Understand pricing strategies.",
        "Identify production and operating costs.",
        "Understand revenue and profit.",
        "Explain competition and market strategy.",
        "Understand business risk and economic planning."
      ],

      lessons: [
        {
          title: "Lesson 1: Introduction to Business Economics",
          explanation: "Business economics applies economic theories and principles to business decisions. It helps managers understand customer demand, production costs, prices, competition, and market conditions. Businesses operate with limited resources, so they must decide how to use money, labour, equipment, and materials efficiently. Business economics supports planning and helps organizations make informed decisions.",
          keyTerms: [
            "Business economics: Application of economic principles to business decisions.",
            "Business decision: A choice made to achieve business objectives.",
            "Resource allocation: Distribution of available resources among different uses.",
            "Efficiency: Achieving results while avoiding unnecessary waste.",
            "Opportunity cost: Value of the next best alternative given up."
          ],
          example: "A bakery compares the cost of producing different bread sizes before deciding which products to offer.",
          activity: "Explain five ways economic knowledge can help a small business.",
          questions: [
            {
              question: "What is business economics?",
              answer: "The application of economic principles to business decisions."
            },
            {
              question: "What is opportunity cost?",
              answer: "The value of the next best alternative given up when making a choice."
            }
          ]
        },

        {
          title: "Lesson 2: Business Objectives and Decision-Making",
          explanation: "Businesses establish objectives to guide their activities and measure performance. Common objectives include earning profit, increasing sales, satisfying customers, expanding operations, improving quality, and maintaining long-term survival. Business decisions should consider available resources, customer needs, market conditions, and possible risks. Good decision-making involves identifying a problem, collecting information, evaluating alternatives, choosing an option, and reviewing the result.",
          keyTerms: [
            "Business objective: A result an organization aims to achieve.",
            "Profit maximization: Attempt to achieve the highest possible profit under given conditions.",
            "Sales growth: Increase in the value or quantity of sales.",
            "Customer satisfaction: The extent to which products and services meet customer expectations.",
            "Decision-making: Process of selecting among available alternatives.",
            "Business strategy: A plan for achieving organizational objectives."
          ],
          example: "A shop may decide to extend its opening hours after studying customer demand and operating costs.",
          activity: "Write five objectives for a small business and explain how each can be measured.",
          questions: [
            {
              question: "Mention four common business objectives.",
              answer: "Profit, sales growth, customer satisfaction, and business survival."
            },
            {
              question: "What is decision-making?",
              answer: "The process of selecting among available alternatives."
            }
          ]
        },

        {
          title: "Lesson 3: Demand Forecasting and Market Research",
          explanation: "Demand forecasting is the process of estimating how much customers may purchase in the future. Businesses use past sales records, customer surveys, market trends, seasonal patterns, and economic conditions to prepare forecasts. Market research involves collecting and analysing information about customers, competitors, and market opportunities. Accurate forecasting can help businesses plan inventory, staffing, production, and budgets.",
          keyTerms: [
            "Demand forecasting: Estimating future demand for goods or services.",
            "Market research: Collection and analysis of market information.",
            "Sales data: Records of completed sales transactions.",
            "Consumer preference: A customer's likes and purchasing choices.",
            "Market trend: A pattern of change in a market.",
            "Seasonality: Repeated changes in demand at particular times of the year."
          ],
          example: "A bakery may examine previous sales records to estimate how many loaves customers are likely to buy during a festive period.",
          activity: "Design five survey questions that a small business could ask its customers.",
          questions: [
            {
              question: "What is demand forecasting?",
              answer: "The process of estimating future demand for goods or services."
            },
            {
              question: "Why is market research important?",
              answer: "It helps businesses understand customers, competitors, and market opportunities."
            }
          ]
        },

        {
          title: "Lesson 4: Pricing Decisions and Strategies",
          explanation: "Pricing is the process of determining how much customers should pay for a product or service. Businesses consider production costs, customer demand, competitors' prices, product quality, and their business objectives. Cost-based pricing uses costs as a starting point, while competition-based pricing considers prices charged by competitors. Value-based pricing considers the value customers believe they receive. Businesses should also consider affordability and applicable laws when setting prices.",
          keyTerms: [
            "Pricing: Process of determining the selling price of a product or service.",
            "Cost-based pricing: Pricing method based on production and operating costs.",
            "Competition-based pricing: Pricing that considers competitors' prices.",
            "Value-based pricing: Pricing based on perceived customer value.",
            "Markup: Amount added to cost to determine a selling price.",
            "Price strategy: Planned approach to setting and adjusting prices."
          ],
          example: "A business calculates its production cost and studies competitors before choosing a suitable selling price.",
          activity: "Create a fictional pricing plan for a product, showing its cost and proposed selling price.",
          questions: [
            {
              question: "What is pricing?",
              answer: "The process of determining the selling price of a product or service."
            },
            {
              question: "Mention three pricing methods.",
              answer: "Cost-based pricing, competition-based pricing, and value-based pricing."
            }
          ]
        },

        {
          title: "Lesson 5: Cost Analysis and Production Planning",
          explanation: "Cost analysis involves identifying and examining the expenses associated with business activities. Businesses may have fixed costs, variable costs, direct costs, and indirect costs. Production planning determines what to produce, how much to produce, and what resources are required. Good planning helps reduce waste, control expenses, improve productivity, and ensure that products are available when customers need them.",
          keyTerms: [
            "Cost analysis: Examination of business expenses.",
            "Fixed cost: Cost that remains unchanged with output within a relevant period.",
            "Variable cost: Cost that changes with production or sales volume.",
            "Direct cost: Expense that can be directly linked to a particular product or activity.",
            "Indirect cost: Expense that supports operations but cannot easily be linked to one product.",
            "Production planning: Organizing resources and activities for production."
          ],
          example: "A bakery identifies flour and packaging as production-related costs and considers rent and administration when preparing its overall budget.",
          activity: "Prepare a simple production budget for a fictional business and classify its expenses.",
          questions: [
            {
              question: "What is cost analysis?",
              answer: "The examination of business expenses."
            },
            {
              question: "What is production planning?",
              answer: "The process of organizing resources and activities required for production."
            }
          ]
        },

        {
          title: "Lesson 6: Revenue, Profit, and Break-Even Analysis",
          explanation: "Revenue is the income a business receives from selling goods or services before deducting expenses. Total revenue is commonly calculated by multiplying selling price by quantity sold. Profit is the amount remaining when total costs are deducted from total revenue. A business breaks even when total revenue equals total costs. Break-even analysis helps managers estimate the sales level required to cover costs and understand how changes in prices or expenses affect business performance.",
          keyTerms: [
            "Revenue: Income received from business sales before deducting expenses.",
            "Total revenue: Selling price multiplied by quantity sold.",
            "Profit: Amount remaining after total costs are deducted from revenue.",
            "Loss: Situation where total costs exceed total revenue.",
            "Break-even point: Level of sales where total revenue equals total costs.",
            "Contribution per unit: Selling price per unit minus variable cost per unit."
          ],
          example: "If a business sells 100 items at ₦500 each, its total revenue is ₦50,000 before expenses are deducted.",
          activity: "Calculate total revenue when 80 products are sold at ₦750 each. Then explain why revenue is not the same as profit.",
          questions: [
            {
              question: "How is total revenue calculated?",
              answer: "Selling price multiplied by quantity sold."
            },
            {
              question: "What is the break-even point?",
              answer: "The level of sales where total revenue equals total costs."
            }
          ]
        },

        {
          title: "Lesson 7: Competition and Business Strategy",
          explanation: "Competition occurs when businesses seek to attract customers who have choices among different sellers. Businesses compete through price, product quality, customer service, innovation, convenience, and brand reputation. Competitive analysis helps an organization understand its strengths, weaknesses, opportunities, and threats. A clear strategy allows businesses to differentiate their products, serve customers effectively, and respond to changes in the market.",
          keyTerms: [
            "Competition: Rivalry between businesses seeking customers.",
            "Competitive advantage: A strength that helps a business perform better than competitors.",
            "Differentiation: Making a product or service distinct from alternatives.",
            "Innovation: Introduction of new or improved ideas, products, or processes.",
            "SWOT analysis: Examination of strengths, weaknesses, opportunities, and threats.",
            "Brand reputation: Public perception of a business or its products."
          ],
          example: "A bakery may attract customers through consistent product quality, reliable delivery, and good customer service.",
          activity: "Prepare a simple SWOT analysis for a fictional small business.",
          questions: [
            {
              question: "What is competitive advantage?",
              answer: "A strength that helps a business perform better than competitors."
            },
            {
              question: "What does SWOT stand for?",
              answer: "Strengths, Weaknesses, Opportunities, and Threats."
            }
          ]
        },

        {
          title: "Lesson 8: Business Risk and Economic Planning",
          explanation: "Business risk refers to uncertainty that may affect an organization's ability to achieve its objectives. Risks may arise from changing customer demand, rising costs, competition, supply interruptions, technology changes, or economic conditions. Businesses can manage risks by identifying possible problems, assessing their likelihood and impact, developing contingency plans, keeping accurate records, and reviewing performance regularly. Economic planning helps businesses prepare for future opportunities and challenges.",
          keyTerms: [
            "Business risk: Uncertainty that may affect business objectives.",
            "Risk assessment: Process of identifying and evaluating possible risks.",
            "Contingency plan: Alternative plan prepared for unexpected situations.",
            "Business budget: Financial plan for expected income and expenses.",
            "Cash flow: Movement of money into and out of a business.",
            "Business sustainability: Ability of a business to continue operating over time."
          ],
          example: "A business that depends on one supplier may identify alternative suppliers in case deliveries are interrupted.",
          activity: "Identify five risks facing a small business and suggest a reasonable response to each.",
          questions: [
            {
              question: "What is business risk?",
              answer: "Uncertainty that may affect an organization's ability to achieve its objectives."
            },
            {
              question: "What is a contingency plan?",
              answer: "An alternative plan prepared for unexpected situations."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "Define business economics.",
          answer: "The application of economic principles to business decisions."
        },
        {
          question: "Mention four common business objectives.",
          answer: "Profit, sales growth, customer satisfaction, and business survival."
        },
        {
          question: "What is demand forecasting?",
          answer: "Estimating future demand for goods or services."
        },
        {
          question: "Mention three pricing methods.",
          answer: "Cost-based pricing, competition-based pricing, and value-based pricing."
        },
        {
          question: "Differentiate between fixed and variable costs.",
          answer: "Fixed costs remain unchanged with output within a relevant period, while variable costs change with output."
        },
        {
          question: "How is total revenue calculated?",
          answer: "Selling price multiplied by quantity sold."
        },
        {
          question: "What is profit?",
          answer: "The amount remaining after total costs are deducted from revenue."
        },
        {
          question: "Define competitive advantage.",
          answer: "A strength that helps a business perform better than competitors."
        },
        {
          question: "What does SWOT stand for?",
          answer: "Strengths, Weaknesses, Opportunities, and Threats."
        },
        {
          question: "What is a contingency plan?",
          answer: "An alternative plan prepared for unexpected situations."
        }
      ],

      summary: "Business economics applies economic knowledge to practical business decisions. It helps organizations understand customer demand, set prices, manage production costs, calculate revenue and profit, compete effectively, and prepare for business risks. These skills support informed planning and long-term business sustainability."
    },

    {
      id: "financial-literacy",
      title: "Financial Literacy",
      faculty: "Economics",
      level: "Beginner",
      duration: "8 Lessons",

      description: "This course introduces financial literacy and teaches students how to manage money responsibly. Students learn about budgeting, saving, banking, financial planning, responsible borrowing, investment fundamentals, financial risks, and entrepreneurship. The course develops practical knowledge for making informed financial decisions and building long-term financial stability.",

      objectives: [
        "Define financial literacy and explain its importance.",
        "Understand personal budgeting.",
        "Learn the importance of saving money.",
        "Understand banking and financial services.",
        "Explain responsible borrowing and debt management.",
        "Understand basic investment concepts and risks.",
        "Develop financial planning skills.",
        "Understand financial fraud prevention and consumer protection."
      ],

      lessons: [
        {
          title: "Lesson 1: Introduction to Financial Literacy",
          explanation: "Financial literacy is the ability to understand and manage money effectively. It includes knowing how to earn, spend, save, borrow, and plan money. Financially literate individuals can make informed decisions about their financial needs and responsibilities. Financial literacy is important for students, workers, entrepreneurs, and families because it helps them avoid unnecessary financial difficulties and plan for future goals.",
          keyTerms: [
            "Financial literacy: Knowledge and skills needed to make informed financial decisions.",
            "Personal finance: Management of an individual's money and financial activities.",
            "Income: Money received from work, business, or other sources.",
            "Expenses: Money spent on goods, services, and obligations.",
            "Financial goal: A specific objective a person wants to achieve using financial resources."
          ],
          example: "A student who understands financial literacy can plan how to use available money for transportation, learning materials, savings, and other needs.",
          activity: "Write five reasons why financial literacy is important in everyday life.",
          questions: [
            {
              question: "What is financial literacy?",
              answer: "The knowledge and skills needed to make informed financial decisions."
            },
            {
              question: "Mention three areas of personal finance.",
              answer: "Budgeting, saving, and responsible borrowing."
            }
          ]
        },

        {
          title: "Lesson 2: Budgeting and Money Management",
          explanation: "A budget is a financial plan showing expected income and expenses over a particular period. Budgeting helps people understand where their money comes from and where it goes. A good budget distinguishes between needs and wants and allows room for savings. People should review their budgets regularly and adjust them when income or expenses change. Spending more than available income without a sustainable plan can create financial difficulties.",
          keyTerms: [
            "Budget: A plan for expected income and expenses.",
            "Income: Money received from different sources.",
            "Expense: Money spent on goods and services.",
            "Needs: Essential items required for everyday living.",
            "Wants: Non-essential items people may desire.",
            "Cash flow: Movement of money into and out of a person or business."
          ],
          example: "A person receiving ₦100,000 monthly can prepare a budget that allocates money to essential expenses, savings, education, and other responsibilities.",
          activity: "Prepare a fictional monthly budget using an income of ₦100,000. Include at least five spending categories and a savings allocation.",
          questions: [
            {
              question: "What is a budget?",
              answer: "A financial plan showing expected income and expenses."
            },
            {
              question: "Differentiate between needs and wants.",
              answer: "Needs are essential for living, while wants are non-essential desires."
            }
          ]
        },

        {
          title: "Lesson 3: Saving and Emergency Funds",
          explanation: "Saving means keeping part of available income for future use instead of spending everything immediately. People save for education, business plans, emergencies, family responsibilities, and other goals. An emergency fund is money reserved for unexpected necessary expenses. Saving regularly can help individuals become more financially prepared. The amount saved depends on income, responsibilities, and personal circumstances.",
          keyTerms: [
            "Saving: Keeping money for future use.",
            "Savings goal: A target amount a person intends to save.",
            "Emergency fund: Money reserved for unexpected necessary expenses.",
            "Interest: Money paid or earned for the use of money.",
            "Compound interest: Interest calculated on the original amount and previously accumulated interest.",
            "Financial discipline: Consistent habits that support responsible money management."
          ],
          example: "A person who saves a small amount regularly may gradually build money for education or unexpected expenses.",
          activity: "Create a simple three-month savings plan using a fictional monthly income.",
          questions: [
            {
              question: "What is saving?",
              answer: "Keeping money for future use rather than spending it immediately."
            },
            {
              question: "What is an emergency fund?",
              answer: "Money reserved for unexpected necessary expenses."
            }
          ]
        },

        {
          title: "Lesson 4: Banking and Financial Services",
          explanation: "Banks and other regulated financial institutions provide services that help individuals and businesses manage money. These services may include savings accounts, current accounts, transfers, payment services, and loans. Customers should understand account terms, charges, transaction records, and security requirements before using financial services. In Nigeria, the Central Bank of Nigeria regulates the banking system, while other relevant authorities supervise different categories of financial institutions.",
          keyTerms: [
            "Bank: Financial institution that provides banking services.",
            "Savings account: Account designed primarily for keeping money.",
            "Current account: Account commonly used for frequent transactions.",
            "Bank transfer: Movement of money from one account to another.",
            "Transaction statement: Record of financial transactions.",
            "Financial regulation: Rules and supervision governing financial institutions."
          ],
          example: "A business owner may use a bank account to receive customer payments, pay suppliers, and maintain transaction records.",
          activity: "Compare the general purposes of savings accounts and current accounts.",
          questions: [
            {
              question: "Mention four services offered by financial institutions.",
              answer: "Savings accounts, transfers, payment services, and loans."
            },
            {
              question: "Why should customers review transaction statements?",
              answer: "To monitor transactions and identify possible errors or unauthorized activity."
            }
          ]
        },

        {
          title: "Lesson 5: Borrowing, Credit, and Debt Management",
          explanation: "Borrowing involves receiving money or resources with an agreement to repay them, often with interest and additional charges. Credit can help individuals and businesses meet financial needs, but borrowing creates obligations. Before accepting a loan, borrowers should understand the interest rate, repayment period, total repayment amount, penalties, and other conditions. Responsible debt management involves borrowing only when appropriate and making realistic repayment plans.",
          keyTerms: [
            "Loan: Money borrowed under agreed repayment conditions.",
            "Credit: An arrangement that allows payment or borrowing now and repayment later.",
            "Interest rate: Percentage charged on borrowed money or earned on savings.",
            "Principal: Original amount borrowed or invested.",
            "Repayment: Payment made to settle a financial obligation.",
            "Debt management: Planning and controlling outstanding financial obligations."
          ],
          example: "A small business considering a loan should calculate whether its expected income can reasonably support the agreed repayments.",
          activity: "List six questions someone should ask before accepting a loan.",
          questions: [
            {
              question: "What is a loan?",
              answer: "Money borrowed under agreed repayment conditions."
            },
            {
              question: "Why is it important to understand loan terms?",
              answer: "To know the repayment obligations, interest, charges, and possible risks."
            }
          ]
        },

        {
          title: "Lesson 6: Introduction to Investment",
          explanation: "Investment involves committing money or other resources to an asset or activity with the expectation of receiving future benefits. Examples include business ownership, government securities, and shares. Investments involve different levels of risk, and returns are not guaranteed. Before making an investment decision, individuals should understand the product, its risks, costs, time horizon, and whether the provider is properly regulated. Investment decisions should be based on research rather than promises of guaranteed high returns.",
          keyTerms: [
            "Investment: Commitment of resources with the expectation of future benefits.",
            "Return: Gain or loss resulting from an investment.",
            "Risk: Possibility that an actual outcome differs from the expected outcome.",
            "Diversification: Spreading resources across different investments.",
            "Asset: Something with economic value owned or controlled by a person or organization.",
            "Liquidity: How easily an asset can be converted into cash."
          ],
          example: "A person researching government securities should understand their terms, maturity dates, risks, and expected returns before making a decision.",
          activity: "Compare savings and investment by explaining their purposes, potential benefits, and risks.",
          questions: [
            {
              question: "What is investment?",
              answer: "The commitment of resources with the expectation of future benefits."
            },
            {
              question: "What is diversification?",
              answer: "Spreading resources across different investments to manage risk."
            }
          ]
        },

        {
          title: "Lesson 7: Financial Planning and Financial Goals",
          explanation: "Financial planning is the process of organizing financial resources to meet present responsibilities and future objectives. Financial goals should be clear, realistic, and measurable. Short-term goals may involve saving for learning materials, while long-term goals may include education or business development. A financial plan should consider income, expenses, savings, possible risks, and changing circumstances. Regular review helps individuals remain aware of their progress.",
          keyTerms: [
            "Financial planning: Organizing money to meet financial objectives.",
            "Short-term goal: A financial objective intended for a relatively near future.",
            "Long-term goal: A financial objective requiring a longer planning period.",
            "Financial target: A measurable amount or result to achieve.",
            "Net worth: Difference between total assets and total liabilities.",
            "Financial review: Examination of financial progress and decisions."
          ],
          example: "Someone planning to start a small business may estimate startup expenses, identify possible income sources, and prepare a savings target.",
          activity: "Prepare a fictional financial plan with one short-term goal and one long-term goal.",
          questions: [
            {
              question: "What is financial planning?",
              answer: "The process of organizing money to meet financial objectives."
            },
            {
              question: "What is net worth?",
              answer: "The difference between total assets and total liabilities."
            }
          ]
        },

        {
          title: "Lesson 8: Financial Security, Fraud Prevention, and Consumer Protection",
          explanation: "Financial security involves protecting money, personal information, and financial accounts from unauthorized access and fraud. Financial fraud may involve false investment offers, impersonation, fake payment notifications, or requests for confidential account information. People should protect their passwords and PINs, verify transaction details, use official financial service channels, and review account activity. They should never share confidential security information with strangers. Consumers should understand their rights and know how to report suspicious financial activities through appropriate official channels.",
          keyTerms: [
            "Financial security: Protection of money and financial information.",
            "Fraud: Dishonest activity intended to obtain money or benefits.",
            "Phishing: Attempt to obtain confidential information through deceptive messages or websites.",
            "Identity theft: Unauthorized use of another person's identifying information.",
            "Consumer protection: Measures that safeguard customers against unfair or deceptive practices.",
            "Transaction verification: Checking that a financial transaction is genuine and accurate."
          ],
          example: "A person receives a message claiming to be from a bank and requesting their PIN. The person should not share the PIN and should contact the bank through its official channel.",
          activity: "Identify five warning signs of financial fraud and explain how consumers can protect themselves.",
          questions: [
            {
              question: "What is phishing?",
              answer: "An attempt to obtain confidential information through deceptive messages or websites."
            },
            {
              question: "Should someone share their banking PIN with a caller claiming to be a bank officer?",
              answer: "No. Banking PINs and passwords must remain confidential."
            }
          ]
        }
      ],

      finalAssessment: [
        {
          question: "Define financial literacy.",
          answer: "The knowledge and skills needed to make informed financial decisions."
        },
        {
          question: "What is a budget?",
          answer: "A financial plan showing expected income and expenses."
        },
        {
          question: "Differentiate between needs and wants.",
          answer: "Needs are essential items, while wants are non-essential desires."
        },
        {
          question: "What is an emergency fund?",
          answer: "Money reserved for unexpected necessary expenses."
        },
        {
          question: "Mention four services offered by financial institutions.",
          answer: "Savings accounts, transfers, payment services, and loans."
        },
        {
          question: "What is a loan?",
          answer: "Money borrowed under agreed repayment conditions."
        },
        {
          question: "Why should people understand investment risks?",
          answer: "Because investment returns are not guaranteed and money can be lost."
        },
        {
          question: "Define diversification.",
          answer: "Spreading resources across different investments to manage risk."
        },
        {
          question: "What is net worth?",
          answer: "The difference between total assets and total liabilities."
        },
        {
          question: "Mention three ways to protect financial information.",
          answer: "Keep PINs confidential, use official financial channels, and verify suspicious transactions."
        }
      ],

      summary: "Financial literacy provides practical knowledge for managing money responsibly. It covers budgeting, saving, banking, borrowing, investment, financial planning, and fraud prevention. These skills help individuals make informed decisions, protect their financial information, manage obligations, and prepare for future goals."
    }
    }
  ]
};
