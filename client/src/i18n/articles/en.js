export default {
  '25-days-of-python': [
    'When I decided to go into AI engineering, the first step was clearly Python. But instead of learning it alone, I chose to learn it in public: a lesson every day, and every lesson a reel on my page, Alya Loading.',
    { h: 'Why in public?' },
    'From day one, the page was about documenting my path: the information, the mistakes and the resources. And to explain an idea to someone else, I have to understand it well first. So every reel became a small test for me before it was a lesson for anyone else.',
    { h: 'How the series worked' },
    {
      list: [
        'Each day had a number and a single topic: from `print` and comments, to variables and data types, conditions and loops, functions, and on to lists and dictionaries.',
        'In each lesson I explain the idea first, then the functions and methods that belong to it.',
        'No background music, only light sound effects, so the focus stays on the explanation.',
        'When a topic was big I split it, like `tuple` and `set`, each in its own calm reel.',
      ],
    },
    { h: 'When the views stalled' },
    'The first reels passed a thousand views, then they started dropping below five hundred. There were two options: stop, or change. So I changed:',
    {
      list: [
        'I made "Python Challenge" rounds: multiple-choice questions on past lessons, and they brought the engagement back.',
        'From day 23 I made the lessons in a dark version of the same identity, with a different explanation style that speaks more directly to the viewer.',
      ],
    },
    { h: 'What I learned' },
    'I learned that numbers go up and down, but consistency is what builds something. And when something doesn’t work, the answer isn’t to stop, it’s to try another way. Today my content has passed 30K views, and the series is still going.',
    { note: 'If you are learning something new, try documenting it. Even if nobody sees it, you will understand it better.' },
  ],

  'souq-alhal-website': [
    'My family works in the wholesale fruit and vegetable trade at Souq Al-Hal. Every morning it was the same story: the phone never stopped, with shop and restaurant owners calling to ask about the day’s prices.',
    { h: 'The problem' },
    'Prices change every day, and the same question was asked dozens of times in the first hours of the morning, the busiest hours of work.',
    { h: 'The idea' },
    'Instead of every customer calling to find out the price, why not put the prices in one place they can check any time? And let them order directly from the same place.',
    {
      list: [
        'A daily prices page for fruit and vegetables.',
        'Direct ordering on WhatsApp, because that is how customers were already used to ordering.',
        'A clear, simple interface that works well on mobile, because that is how customers use it.',
      ],
    },
    { h: 'The tech' },
    'I built the site with React and Tailwind, and used Supabase to store the data. I chose tools that let me build quickly and change things easily, because a real project keeps changing with the work.',
    { h: 'What I learned' },
    'This was my first project for a real client, even if the client was my family. I learned that the first step isn’t the code. The first step is listening to the problem from the person who has it and understanding how their day works. The code comes later.',
    { note: 'The best project to start with is a real problem you can see around you.' },
  ],

  'python-challenge': [
    'After publishing more than twenty Python lessons, I tried something different: instead of a new lesson, questions. I called it "Python Challenge".',
    { h: 'What the challenge is' },
    'Each round has five multiple-choice questions on the lessons from day 1 to day 22. The viewer sees the question, thinks, and then the answer appears.',
    { h: 'What happened' },
    'These rounds brought the highest engagement on the page, at a time when views on regular lessons were dropping.',
    { h: 'Why, in my view?' },
    {
      list: [
        'A question makes the viewer take part, not just watch. They stop, think and answer in their head.',
        'It gives a sense of achievement when the answer is right, and shows the gaps when it is wrong.',
        'It reviews older lessons, so people who missed them go back to them.',
      ],
    },
    { h: 'What I changed after' },
    'I started seeing educational content as practice, not only explanation. That pushed me to think about a more hands-on side, not just lessons.',
    { note: 'Real learning happens when you try to answer, not only when you hear the answer.' },
  ],

  'ai-engineering-plan-2027': [
    'I graduate in Software Engineering in 2027, and my goal is to work in AI engineering. This article is my plan, and I’m writing it so I can come back to it and hold myself to it.',
    { h: 'Where I start' },
    'At university I studied courses like Artificial Intelligence, Machine Learning, Natural Language Processing and Data Mining. But courses alone aren’t enough. I need a strong programming base and hands-on practice.',
    { h: 'The stages' },
    {
      list: [
        'Python basics: from variables to handling errors and libraries. I’m documenting this stage day by day on my page.',
        'Object-oriented programming: `class` and `object`, `__init__` and `self`, inheritance and encapsulation, because most libraries are built on them.',
        'Machine learning concepts: understanding the terms properly before the tools, starting with Machine Learning itself.',
        'Practical projects: every stage has to end with something that works, not just notes.',
      ],
    },
    { h: 'How I’ll go about it' },
    'Step by step, in order. I don’t move to a new topic before finishing the one before it. And everything I learn I share in Arabic on Alya Loading, because explaining is the best test of understanding.',
    { h: 'Why write it in public?' },
    'Because a written plan is harder to forget. And because I hope it helps someone else thinking about starting the same path.',
    { note: 'A plan doesn’t have to be complete to start. It has to be clear enough to know the next step.' },
  ],

  'assign-vs-equal': [
    'One of the most common mistakes at the start is mixing up `=` and `==`. They look alike, but they do completely different things.',
    { h: '`=` assigns' },
    'A single sign means: "put this value in this variable".',
    { code: 'age = 20\nname = "Alya"' },
    { h: '`==` compares' },
    'Two signs mean a question: "are these two values equal?", and the answer is always `True` or `False`.',
    { code: 'print(age == 20)   # True\nprint(age == 25)   # False' },
    { h: 'Where does the mistake happen?' },
    'Usually inside an `if`. If you write `=` instead of `==`, Python refuses and raises an error:',
    { code: 'if age = 20:      # SyntaxError\n    print("yes")\n\nif age == 20:     # correct\n    print("yes")' },
    { h: 'How to remember' },
    {
      list: [
        '`=` gives: the value on the right goes into the variable on the left.',
        '`==` asks: the answer is always `True` or `False`.',
        'If the line is a question, after `if` or `while`, you usually want `==`.',
      ],
    },
    { note: 'There is also `!=`, meaning "not equal". Same idea as `==`, just the opposite.' },
  ],

  'reading-error-messages': [
    'When a red error message appears, the first feeling is fear. But an error message isn’t against you. It tells you exactly what went wrong and where.',
    { h: 'Read from the bottom up' },
    'The last line matters most: it has the type of error and the reason. The lines above it tell you where it happened.',
    { code: 'Traceback (most recent call last):\n  File "main.py", line 3, in <module>\n    print(total + 5)\nNameError: name \'total\' is not defined' },
    {
      list: [
        '`line 3`: the mistake is on the third line.',
        '`NameError`: the type of error, meaning an unknown name.',
        "`name 'total' is not defined`: the variable `total` wasn’t defined before we used it.",
      ],
    },
    { h: 'The most common errors at the start' },
    {
      list: [
        '`SyntaxError`: a mistake in how the code is written, like a missing `:` after `if` or a missing bracket.',
        '`NameError`: a variable or function name that doesn’t exist, or is misspelled.',
        '`TypeError`: an operation on a type that doesn’t support it, like adding text to a number.',
        '`IndentationError`: the spaces at the start of a line aren’t right.',
        '`IndexError`: asking for an item at a position beyond the length of the list.',
      ],
    },
    { h: 'Simple steps' },
    {
      list: [
        'Read the last line calmly.',
        'Go to the line the message mentions.',
        'If you don’t understand it, copy the last line and search for it. Someone has surely had the same thing.',
      ],
    },
    { note: 'Every error message you read and understand makes you faster next time.' },
  ],

  'what-is-machine-learning': [
    'Machine Learning is a way to let a computer learn from examples, instead of writing every rule for it by hand.',
    { h: 'Regular programming' },
    'In regular programming we write the rules: "if this happens, do that". The computer only follows them.',
    { h: 'Machine learning' },
    'Here we give the computer many examples along with the right answer, and it finds the pattern that connects them on its own. Then it uses that pattern on new examples it has never seen.',
    { h: 'An everyday example' },
    'Spam filtering in email. Instead of writing down every suspicious word, we give the model thousands of messages, each labelled "spam" or "not spam", and it learns to tell them apart on its own.',
    { h: 'Three words to know' },
    {
      list: [
        'Data: the examples we learn from.',
        'Model: the thing that learns the pattern.',
        'Training: the stage where the model learns from the data.',
      ],
    },
    { h: 'Why it matters' },
    'Because many problems are hard to write rules for by hand, like recognising images or understanding language. That is where machine learning helps.',
    { note: 'A model is only as good as the data it learned from.' },
  ],

  'lists-vs-dicts': [
    'Lists and dictionaries are among the things you will use most in Python. The question is always: when do I use each one?',
    { h: 'A list: order' },
    'A list is an ordered group of items, and you reach each item by its position, which starts at zero.',
    { code: 'tasks = ["study", "exercise", "read"]\nprint(tasks[0])        # study\ntasks.append("write")' },
    'Use it when you have items of the same kind and the order matters: tasks, names, grades.',
    { h: 'A dictionary: key and value' },
    'A dictionary links each key to a value, and you reach the value by its key, not by a number.',
    { code: 'student = {"name": "Alya", "year": 2027}\nprint(student["name"])  # Alya\nstudent["major"] = "SE"' },
    'Use it when you have information about one thing, and each piece of information has a name.',
    { h: 'Two practical examples' },
    {
      list: [
        'A shopping list: a `list`, because the items come one after another and the order matters to you.',
        'Product details (name, price, quantity): a `dict`, because each value means something different.',
      ],
    },
    'And you can combine them: a list of dictionaries, like a list of products where each product is a dictionary.',
    { code: 'products = [\n    {"name": "apple", "price": 10},\n    {"name": "banana", "price": 8},\n]' },
    { note: 'If you ask "what is its number?", use a `list`. If you ask "what is its name?", use a `dict`.' },
  ],
}
