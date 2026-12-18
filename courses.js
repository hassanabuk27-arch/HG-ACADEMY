
// HG ACADEMY - COURSE CONTENT
// Faculty: Computer Engineering

window.HG_COURSES = {
  "Computer Engineering": [
    {
      name: "Computer Fundamentals",
      introduction: `Computer Fundamentals introduces students to computers, their history, components, operations and everyday applications. A computer is an electronic device that accepts data, processes it according to instructions, stores information and produces useful results.

      This course gives beginners the basic knowledge needed before studying programming, web development, networking and other areas of computing.`,
      objectives: [
        "Understand what a computer is.",
        "Explain the history and development of computers.",
        "Identify the major components of a computer.",
        "Understand hardware and software.",
        "Explain input, processing, output and storage.",
        "Understand computer memory and storage devices.",
        "Learn basic computer security and responsible use.",
        "Recognise the uses of computers in society."
      ],
      lessons: [
        {
          title: "Lesson 1: Introduction to Computers",
          explanation: `A computer is an electronic machine that receives data, processes it and produces information.

Data means raw facts, such as numbers, names and dates. Information is data that has been organised into a useful form.

For example, when a teacher enters students' examination scores into a computer and calculates their average, the scores are data while the calculated results are information.

The basic activities of a computer are input, processing, output and storage.`,
          keyTerms: [
            "Computer: An electronic device that processes data.",
            "Data: Raw facts that have not yet been organised.",
            "Information: Processed data that has meaning.",
            "Processing: Changing data into useful information."
          ],
          example: "A student enters 60, 70 and 80 into a spreadsheet. The computer calculates the average as 70.",
          activity: "Write down five ways people use computers in their daily lives.",
          questions: [
            {
              question: "What is a computer?",
              answer: "An electronic device that receives and processes data to produce information."
            },
            {
              question: "What is the difference between data and information?",
              answer: "Data is raw facts, while information is processed data that has meaning."
            
    },
    {
      name: "HTML and CSS",
      introduction: `HTML and CSS are two essential technologies used to create websites. HTML provides the structure and content of a webpage, while CSS controls its appearance, layout and design.

This course introduces students to website development from the beginning. Students will learn how to create webpages, add headings, paragraphs, images, links, lists, forms and tables, and style them using CSS.

At the end of this course, students should understand how HTML and CSS work together to create a basic responsive website.`,
      objectives: [
        "Understand the meaning and purpose of HTML.",
        "Understand the meaning and purpose of CSS.",
        "Create a basic HTML document.",
        "Use headings, paragraphs and text formatting.",
        "Add images and hyperlinks.",
        "Create lists and tables.",
        "Build simple HTML forms.",
        "Apply CSS colours, fonts, spacing and borders.",
        "Understand CSS selectors and the box model.",
        "Create a simple responsive webpage."
      ],
      lessons: [
        {
          title: "Lesson 1: Introduction to HTML",
          explanation: `HTML means HyperText Markup Language. It is the standard markup language used to organise content on webpages.

HTML uses elements to describe different parts of a webpage. For example, a heading is written using a heading element, while a paragraph is written using a paragraph element.

HTML is not a programming language because it mainly describes the structure of content rather than providing programming logic.

Most HTML elements have an opening tag and a closing tag. Some elements, such as image elements, do not require a closing tag.

A browser reads HTML and displays the webpage to the user.`,
          keyTerms: [
            "HTML: HyperText Markup Language.",
            "Element: A part of an HTML document.",
            "Tag: Markup used to identify an HTML element.",
            "Browser: Software used to open websites."
          ],
          example: `<!DOCTYPE html>
<html>
<head>
  <title>My First Website</title>
</head>
<body>
  <h1>Welcome to My Website</h1>
  <p>I am learning HTML.</p>
</body>
</html>`,
          activity: "Create a webpage with a title, one heading and one paragraph.",
          questions: [
            {
              question: "What does HTML stand for?",
              answer: "HyperText Markup Language."
            },
            {
              question: "Is HTML a programming language?",
              answer: "No. It is a markup language."
            }
          ]
        },
        {
          title: "Lesson 2: HTML Document Structure",
          explanation: `Every normal HTML document has a basic structure.

The DOCTYPE declaration tells the browser to use modern HTML standards.

The html element contains the entire document.

The head element contains information about the webpage, such as its title, character encoding and links to CSS files.

The title element gives the webpage a title displayed in the browser tab.

The body element contains the visible content of the webpage.

The meta viewport setting helps webpages display properly on mobile devices.`,
          keyTerms: [
            "DOCTYPE: Declares the HTML document type.",
            "Head: Contains document information.",
            "Body: Contains visible webpage content.",
            "Title: The name shown in the browser tab.",
            "Viewport: The visible area of a webpage."
          ],
          example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>HG Academy</title>
</head>
<body>
  <h1>Welcome to HG Academy</h1>
</body>
</html>`,
          activity: "Write a complete HTML document and change its title to your own website name.",
          questions: [
            {
              question: "Which element contains visible webpage content?",
              answer: "The body element."
            },
            {
              question: "What is the purpose of the title element?",
              answer: "It sets the webpage title shown in the browser tab."
            }
          ]
        },
        {
          title: "Lesson 3: Headings, Paragraphs and Text",
          explanation: `HTML provides six heading levels, from h1 to h6. H1 is the highest-level heading, while h6 is the lowest.

The p element creates paragraphs.

The strong element indicates important text, and the em element gives emphasis.

The br element creates a line break. The hr element represents a thematic break, often displayed as a horizontal line.

Use headings in a logical order so that visitors and assistive technologies can understand the organisation of your page.`,
          keyTerms: [
            "Heading: A title or section label.",
            "Paragraph: A block of written text.",
            "Strong: Marks important content.",
            "Emphasis: Gives text additional emphasis.",
            "Line break: Moves text to a new line."
          ],
          example: `<h1>About HG Academy</h1>
<h2>Our Mission</h2>
<p>We help students develop useful skills.</p>
<p><strong>Learn today.</strong> Build tomorrow.</p>
<p><em>Education creates opportunities.</em></p>
<hr>`,
          activity: "Create a page about yourself using at least three headings and four paragraphs.",
          questions: [
            {
              question: "How many standard HTML heading levels are available?",
              answer: "Six, from h1 to h6."
            },
            {
              question: "Which element creates a paragraph?",
              answer: "The p element."
            }
          ]
        },
        {
          title: "Lesson 4: Links and Images",
          explanation: `A hyperlink allows a visitor to move from one webpage or resource to another.

The a element creates a link. Its href attribute specifies the destination.

Images are added using the img element. The src attribute specifies the image location, while alt provides alternative text describing the image.

Alternative text helps users who cannot see the image and improves accessibility.

You should use meaningful link text and appropriate image descriptions.`,
          keyTerms: [
            "Hyperlink: A clickable connection to another resource.",
            "Anchor: The HTML a element used to create links.",
            "href: An attribute specifying a link destination.",
            "Image: A visual element displayed on a webpage.",
            "alt: Alternative text describing an image."
          ],
          example: `<a href="https://example.com">Visit Example</a>

<img src="school.jpg"
     alt="Students learning in a classroom"
     width="300">`,
          activity: "Add one image and two working links to your webpage.",
          questions: [
            {
              question: "Which attribute specifies the destination of a link?",
              answer: "The href attribute."
            },
            {
              question: "Why is alt text important?",
              answer: "It describes an image for accessibility and when an image cannot be displayed."
            }
          ]
        },
        {
          title: "Lesson 5: HTML Lists and Tables",
          explanation: `HTML lists organise related items.

An unordered list uses ul and displays items with bullet points. An ordered list uses ol and displays items in a sequence. Each list item is written using li.

Tables organise information into rows and columns.

The table element creates a table, tr creates a row, th creates a heading cell and td creates a normal data cell.

Tables should be used for tabular information rather than for arranging the entire webpage.`,
          keyTerms: [
            "ul: Unordered list.",
            "ol: Ordered list.",
            "li: List item.",
            "table: Table container.",
            "tr: Table row.",
            "th: Table heading cell.",
            "td: Table data cell."
          ],
          example: `<h2>My Subjects</h2>
<ul>
  <li>Computer Science</li>
  <li>Mathematics</li>
</ul>

<table border="1">
  <tr>
    <th>Name</th>
    <th>Score</th>
  </tr>
  <tr>
    <td>Amina</td>
    <td>85</td>
  </tr>
</table>`,
          activity: "Create a list of five subjects and a table showing three students and their scores.",
          questions: [
            {
              question: "Which element creates an ordered list?",
              answer: "The ol element."
            },
            {
              question: "Which element creates a table row?",
              answer: "The tr element."
            }
          ]
        },
        {
          title: "Lesson 6: HTML Forms",
          explanation: `HTML forms collect information from website visitors.

The form element contains form controls. Input elements allow users to enter different kinds of information.

Common input types include text, email, password, number, date and checkbox.

The label element describes an input field. The required attribute tells the browser that a field must be completed before normal form submission.

The button element can submit a form.

HTML forms provide the interface for collecting information. A real registration system also needs suitable server-side or backend processing to securely handle the submitted information.`,
          keyTerms: [
            "Form: A webpage section used to collect information.",
            "Input: A field where a user enters data.",
            "Label: Text describing a form field.",
            "Required: An attribute indicating a necessary field.",
            "Submit: Sending form information for processing."
          ],
          example: `<form>
  <label for="student">Full Name</label>
  <input id="student" type="text" required>

  <label for="email">Email</label>
  <input id="email" type="email" required>

  <button type="submit">Register</button>
</form>`,
          activity: "Create a student registration form with name, email and phone fields. Do not collect real passwords in this practice exercise.",
          questions: [
            {
              question: "What is the purpose of an HTML form?",
              answer: "To collect information from users."
            },
            {
              question: "What does the required attribute do?",
              answer: "It makes a field necessary before normal form submission."
            }
          ]
        },
        {
          title: "Lesson 7: Introduction to CSS",
          explanation: `CSS means Cascading Style Sheets. It controls the appearance and layout of HTML webpages.

CSS can change colours, fonts, backgrounds, spacing, borders and the position of elements.

There are three common ways to add CSS.

Inline CSS is written inside an HTML element using the style attribute.

Internal CSS is written inside a style element in the HTML head.

External CSS is written in a separate .css file and connected using a link element.

External CSS is useful for larger websites because one stylesheet can control the appearance of many pages.`,
          keyTerms: [
            "CSS: Cascading Style Sheets.",
            "Style: The visual appearance of an element.",
            "Inline CSS: CSS written inside an HTML element.",
            "Internal CSS: CSS written in a style element.",
            "External CSS: CSS stored in a separate file."
          ],
          example: `<head>
  <link rel="stylesheet" href="style.css">
</head>

<body>
  <h1>My Website</h1>
</body>

/* In style.css */
h1 {
  color: green;
  text-align: center;
}`,
          activity: "Create a file named style.css and connect it to your HTML page.",
          questions: [
            {
              question: "What does CSS stand for?",
              answer: "Cascading Style Sheets."
            },
            {
              question: "Which CSS method uses a separate file?",
              answer: "External CSS."
            }
          ]
        },
        {
          title: "Lesson 8: CSS Selectors, Colours and Fonts",
          explanation: `CSS selectors identify the HTML elements that should receive a style.

An element selector targets an HTML element such as p or h1.

A class selector begins with a dot and targets elements with a matching class attribute.

An ID selector begins with a hash symbol and targets an element with a matching ID.

CSS colours can be written using colour names, hexadecimal values, RGB and other supported colour formats.

Font properties control text appearance, including font-family, font-size and font-weight.`,
          keyTerms: [
            "Selector: Identifies elements to style.",
            "Class: A reusable HTML identifier for styling.",
            "ID: An identifier intended to be unique on a page.",
            "Hex colour: A colour represented using hexadecimal notation.",
            "Font family: The typeface used for text."
          ],
          example: `h1 {
  color: blue;
}

.note {
  background-color: lightyellow;
}

#main-title {
  font-size: 30px;
}

p {
  font-family: Arial, sans-serif;
}`,
          activity: "Style a heading using an element selector, a paragraph using a class and another element using an ID.",
          questions: [
            {
              question: "What symbol begins a CSS class selector?",
              answer: "A dot (.)."
            },
            {
              question: "What symbol begins an ID selector?",
              answer: "A hash (#)."
            }
          ]
        },
        {
          title: "Lesson 9: CSS Box Model and Layout",
          explanation: `Every HTML element can be understood as a rectangular box.

The CSS box model contains content, padding, border and margin.

Content is the actual text or image inside an element.

Padding is the space between the content and its border.

Border surrounds the content and padding.

Margin is the space outside the border.

CSS layout tools such as Flexbox and Grid help developers arrange elements into organised page layouts.

The box-sizing property can make width calculations easier. With border-box, an element's declared width includes its padding and border.`,
          keyTerms: [
            "Content: The actual material inside an element.",
            "Padding: Space inside the border.",
            "Border: The boundary surrounding an element.",
            "Margin: Space outside the border.",
            "Flexbox: A CSS layout system for arranging items.",
            "Grid: A CSS layout system using rows and columns."
          ],
          example: `.card {
  width: 300px;
  padding: 20px;
  border: 2px solid gray;
  margin: 15px;
  box-sizing: border-box;
}`,
          activity: "Create three cards and arrange them using CSS Flexbox.",
          questions: [
            {
              question: "Which box model property creates space inside the border?",
              answer: "Padding."
            },
            {
              question: "Which property creates space outside the border?",
              answer: "Margin."
            }
          ]
        },
        {
          title: "Lesson 10: Responsive Web Design and Final Project",
          explanation: `Responsive web design allows a webpage to adapt to different screen sizes, including phones, tablets and computers.

A responsive page should remain readable and usable on small and large screens.

The viewport meta tag helps browsers display pages according to the device width.

CSS media queries apply styles when certain conditions are met, such as a maximum screen width.

Flexible layouts, percentage widths, Flexbox and Grid can also help create responsive designs.

The final project brings together the HTML and CSS skills learned in this course.`,
          keyTerms: [
            "Responsive design: A layout that adapts to different screens.",
            "Media query: A CSS rule that applies styles under specified conditions.",
            "Viewport: The visible area of a webpage.",
            "Mobile-first: A design approach that starts with smaller screens."
          ],
          example: `/* Default layout */
.container {
  display: flex;
  gap: 15px;
}

/* Smaller screens */
@media (max-width: 600px) {
  .container {
    flex-direction: column;
  }
}`,
          activity: "Build a responsive student profile webpage containing a heading, profile image, biography, list of skills and contact section. Test it on a phone and a computer.",
          questions: [
            {
              question: "What is responsive web design?",
              answer: "A method of designing websites so they adapt to different screen sizes."
            },
            {
              question: "What is the purpose of a CSS media query?",
              answer: "It applies CSS styles when specified conditions, such as screen width, are met."
            }
          ]
        }
      ],
      finalAssessment: [
        {
          question: "Explain the difference between HTML and CSS.",
          answer: "HTML structures webpage content, while CSS controls its appearance and layout."
        },
        {
          question: "Write the basic structure of an HTML document.",
          answer: "A document includes DOCTYPE, html, head, title and body elements."
        },
        {
          question: "What is the purpose of the href attribute?",
          answer: "It specifies the destination of a hyperlink."
        },
        {
          question: "Explain the difference between class and ID selectors.",
          answer: "A class can be reused on many elements, while an ID should identify one unique element on a page."
        },
        {
          question: "Name the four parts of the CSS box model.",
          answer: "Content, padding, border and margin."
        },
        {
          question: "What is a media query?",
          answer: "A CSS feature used to apply styles under specified conditions, such as screen width."
        }
      ],
      summary: `Students have learned the foundations of HTML and CSS, including document structure, text, links, images, lists, tables, forms, styling, selectors, the box model and responsive design. They should now be able to create and style a basic webpage and understand how to continue into JavaScript and full web development.`
    }

        {
          title: "Lesson 2: History and Generations of Computers",
          explanation: `Computers developed over many years. Early calculating tools helped people perform mathematical operations. Later, mechanical and electronic machines made calculations faster.

Computer development is commonly described in five generations:

First generation: Used vacuum tubes and were very large.

Second generation: Used transistors, which made computers smaller and more reliable.

Third generation: Used integrated circuits containing many electronic components.

Fourth generation: Used microprocessors, allowing personal computers to become widely available.

Fifth generation: Focuses on advanced computing, artificial intelligence and systems that can perform increasingly complex tasks.

These generations describe major changes in computer technology.`,
          keyTerms: [
            "Vacuum tube: An early electronic component.",
            "Transistor: A component used to control electronic signals.",
            "Integrated circuit: A small chip containing electronic components.",
            "Microprocessor: A chip that performs central processing tasks."
          ],
          example: "Modern laptops use microprocessors and are much smaller than many early computers.",
          activity: "Create a table showing the five generations and one major feature of each.",
          questions: [
            {
              question: "Which generation introduced microprocessors?",
              answer: "The fourth generation."
            },
            {
              question: "What major component was used in first-generation computers?",
              answer: "Vacuum tubes."
            }
          ]
        },
        {
          title: "Lesson 3: Types of Computers",
          explanation: `Computers can be classified according to their size, purpose and processing ability.

Supercomputers are extremely powerful systems used for complex scientific calculations.

Mainframe computers handle large amounts of information and support many users, often in large organisations.

Minicomputers are a historical category of mid-sized multi-user computers.

Microcomputers are smaller computers designed for individual use. Examples include desktop computers, laptops and some tablets.

Computers can also be classified as general-purpose or special-purpose. General-purpose computers perform many different tasks, while special-purpose systems are designed for particular tasks.`,
          keyTerms: [
            "Supercomputer: A highly powerful computer for complex calculations.",
            "Mainframe: A large system designed to process substantial amounts of data.",
            "Microcomputer: A relatively small computer for individual use.",
            "General-purpose: Designed to perform many types of tasks."
          ],
          example: "A laptop is a microcomputer used for studying, writing, browsing and programming.",
          activity: "Identify three types of computers and explain where each may be used.",
          questions: [
            {
              question: "Which computer type is designed for very complex calculations?",
              answer: "A supercomputer."
            },
            {
              question: "Is a laptop a microcomputer?",
              answer: "Yes."
            }
          ]
        },
        {
          title: "Lesson 4: Computer Hardware",
          explanation: `Hardware refers to the physical parts of a computer that can be seen and touched.

Examples include the monitor, keyboard, mouse, motherboard, processor, memory, hard drive and printer.

The CPU, or Central Processing Unit, performs instructions and controls many computer operations. It is often described as the brain of the computer.

The motherboard connects important components and allows them to communicate.

Hardware needs software instructions to perform useful tasks.`,
          keyTerms: [
            "Hardware: The physical components of a computer.",
            "CPU: Central Processing Unit.",
            "Monitor: A screen that displays information.",
            "Keyboard: An input device used to enter text.",
            "Motherboard: The main board connecting computer components."
          ],
          example: "When you type a sentence, the keyboard sends input to the computer and the monitor displays the result.",
          activity: "Identify five hardware components and describe what each one does.",
          questions: [
            {
              question: "What is computer hardware?",
              answer: "The physical parts of a computer that can be seen and touched."
            },
            {
              question: "What does CPU stand for?",
              answer: "Central Processing Unit."
            }
          ]
        },
        {
          title: "Lesson 5: Computer Software",
          explanation: `Software is a collection of programs and instructions that tell a computer what to do. Unlike hardware, software cannot be physically touched.

System software helps operate and manage the computer. An operating system is an example.

Application software helps users perform particular tasks. Examples include word processors, spreadsheets, browsers and presentation programs.

Programming software helps developers create and test computer programs.

Hardware and software depend on each other: hardware provides the physical equipment, while software provides instructions.`,
          keyTerms: [
            "Software: Programs and instructions used by a computer.",
            "Operating system: Software that manages computer resources.",
            "Application: Software designed for a particular user task.",
            "Program: A set of instructions for a computer."
          ],
          example: "A web browser is application software. It allows users to visit websites.",
          activity: "List three applications and one operating system you know.",
          questions: [
            {
              question: "What is software?",
              answer: "Programs and instructions that tell a computer what to do."
            },
            {
              question: "Give one example of system software.",
              answer: "An operating system such as Windows or Linux."
            }
          ]
        },
        {
          title: "Lesson 6: Input, Processing, Output and Storage",
          explanation: `A computer system performs four basic activities.

Input: Data is entered through devices such as a keyboard, mouse, microphone or scanner.

Processing: The CPU works on the data according to instructions.

Output: The computer presents results through devices such as monitors, printers and speakers.

Storage: Data and information are saved so they can be used later.

These activities are often called the IPO cycle, with storage included as another important function.`,
          keyTerms: [
            "Input: Data entered into a computer.",
            "Processing: Work performed on data.",
            "Output: Results produced by a computer.",
            "Storage: Saving data for future use."
          ],
          example: "When you calculate 5 + 7, entering the numbers is input, calculating is processing, displaying 12 is output, and saving the result is storage.",
          activity: "Describe the input, processing and output in a student examination result system.",
          questions: [
            {
              question: "Which device can be used to enter text?",
              answer: "A keyboard."
            },
            {
              question: "What is output?",
              answer: "The result produced by a computer after processing."
            }
          ]
        },
        {
          title: "Lesson 7: Computer Memory and Storage",
          explanation: `Computer memory and storage help a computer keep data and instructions.

RAM means Random Access Memory. It temporarily holds data and programs currently being used. Its contents are normally lost when the computer is switched off.

ROM means Read Only Memory. It stores important instructions used by the computer and retains its contents without normal power.

Secondary storage keeps information for longer periods. Examples include hard disk drives, solid-state drives, memory cards and USB flash drives.

Storage capacity is commonly measured in bytes, kilobytes, megabytes, gigabytes and terabytes.`,
          keyTerms: [
            "RAM: Temporary working memory.",
            "ROM: Memory that retains stored instructions.",
            "HDD: Hard Disk Drive.",
            "SSD: Solid-State Drive.",
            "Byte: A basic unit of digital information."
          ],
          example: "A computer may use RAM while editing a document and save the document on an SSD.",
          activity: "Explain the difference between RAM and secondary storage.",
          questions: [
            {
              question: "What does RAM stand for?",
              answer: "Random Access Memory."
            },
            {
              question: "Name two secondary storage devices.",
              answer: "A hard disk drive and a USB flash drive."
            }
          ]
        },
        {
          title: "Lesson 8: Computer Security and Responsible Use",
          explanation: `Computer security means protecting computers, accounts and information from damage, unauthorised access and misuse.

Good security habits include using strong and unique passwords, updating software, backing up important files and avoiding suspicious links or attachments.

Privacy is also important. Personal information should not be shared carelessly.

Responsible computer use includes respecting other people's work, avoiding harmful activities, following applicable laws and treating other users respectfully.

No single security measure protects everything. Good security depends on several safe habits working together.`,
          keyTerms: [
            "Cybersecurity: Protecting digital systems and information.",
            "Password: A secret used to access an account.",
            "Backup: An extra copy of important information.",
            "Privacy: Protecting personal information.",
            "Malware: Software designed to cause harm or perform unwanted actions."
          ],
          example: "A student protects an email account by using a unique password and enabling two-step verification.",
          activity: "Write five safe habits every computer user should practise.",
          questions: [
            {
              question: "Why should you avoid suspicious links?",
              answer: "They may lead to scams, stolen information or harmful software."
            },
            {
              question: "What is a backup?",
              answer: "An extra copy of information kept in case the original is lost or damaged."
            }
          ]
        }
      ],
      finalAssessment: [
        {
          question: "Explain the difference between hardware and software.",
          answer: "Hardware is the physical equipment, while software is the programs and instructions used by the computer."
        },
        {
          question: "Describe the four basic activities of a computer.",
          answer: "Input, processing, output and storage."
        },
        {
          question: "Explain one difference between RAM and ROM.",
          answer: "RAM is temporary working memory, while ROM retains stored instructions."
        },
        {
          question: "Give four examples of computer hardware.",
          answer: "Monitor, keyboard, mouse and motherboard."
        },
        {
          question: "Mention three ways to protect a computer account.",
          answer: "Use a strong unique password, enable two-step verification and avoid suspicious links."
        }
      ],
      summary: `In this course, students learned the meaning of computers, their history, types, hardware, software, input and output, memory, storage and basic security. These concepts form the foundation for further study in computing and technology.`
    }
  ]
};

