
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
            }
          ]
        },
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

