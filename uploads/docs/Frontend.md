# ($) Frontend Documentation

## ($) Introduction
The frontend of the Kodin platform is responsible for providing the user interface (UI) that interacts with the backend and handles user input. It is built using modern web technologies, ensuring a responsive, interactive, and user-friendly experience across various devices.

## ($) Project Structure

The frontend project is organized into several key directories and files that manage different aspects of the user interface:

    .
    ├── public/
    ├── src/
    │   ├── assets/
    │   ├── components/
    │   ├── context/
    │   ├── pages/
    │   ├── styles/
    │   ├── keycloak.js
    │   ├── index.tsx
    ├── DockerFile.Frontend
    ├── package-lock.json
    ├── package.json
    ├── tsconfig.json    


# ($) Key Components and Their Functionality

The frontend of Kodin is built using React.js, which provides a component-based architecture. Here are all of the key components:

## bars
- **CustomListsOfTasksSidebar.tsx**
    - **Purpose**: This component renders a sidebar that allows users to search, create, and remove task categories. It includes a search bar to filter existing categories and an overlay to create new categories.
    - **Collaboration**: Works with the parent component to handle category creation _onCategoryCreate_ and removal _onCategoryRemove_. It uses **SearchBar.tsx** for the category search functionality and filters the list based on the search term. There is no direct interaction with **TaskContext.tsx** in this component as it does not manage task-specific data but handles category-level data instead.
- **TaskWriterSidebar.tsx**
    - **Purpose**: This sidebar is used for displaying task writing options for admins or instructors who are adding or editing tasks. It allows for toggling the sidebar visibility and provides options to run or submit a task.
    - **Collaboration**: Communicates with **useTaskContext** to fetch and display task data (such as the task description) from **TaskContext.tsx**. It does not directly interact with **CreateTaskForm.tsx** but may work alongside it to provide a complete task editing interface. It provides **onRun** and **onSubmit** buttons for running and submitting tasks.

## calendar
- **calendarBody.tsx**
    - **Purpose**: Displays the main body of the calendar interface, showing classrooms scheduled for specific days and time slots. It allows teachers to add new classes by clicking empty time slots and provides functionality to delete or edit existing classes.
    - **Collaboration**: Integrates with **TaskContext.tsx** to manage classroom data (though indirectly by using API calls for fetching classrooms). Works with **AuthContext.tsx** for user authentication and role validation (e.g., allowing only teachers to add or edit classes). Collaborates with **EditOptions.tsx** to provide class editing and deleting functionality, and it uses **Link** to navigate to class pages.

## class
- **ClassProperties.tsx**
    - **Purpose**: This component displays the properties and details of a class, such as class name, subject, and class teacher. It also allows teachers to edit these properties if _editMode_ is enabled.
    - **Collaboration**: Works with **AuthContext.tsx** to manage user authentication and role-based access (only allowing teachers to edit class properties). It uses **axios** to fetch and update class data from the backend and stores this data in the state. The component is also dependent on the **useLocation** hook from _react-router-dom_ to manage navigation state and trigger the edit mode.
- **PoolOfStudents.tsx**
    - **Purpose**: Displays a pool of students in the class, showing their names, rank, total honor, and associated notes. It includes functionality for searching, pagination, and interactive student bubbles that can be dragged within a defined pool radius. Teachers can also add, update, or delete notes for students.
    - **Collaboration**: Collaborates with **Student.tsx** to display individual student information and **ClassroomContext.tsx** for managing class and student data. Interacts with **AuthContext.tsx** for user authentication and role validation (allowing only teachers to perform certain actions like adding or removing students). Also utilizes **axios** for fetching and updating student data from the backend. Additionally, it integrates with **StudentSearchBar.tsx** for searching students and **StudentFilter.tsx** for filtering students (only visible to teachers).
- **Student.tsx**
    - **Purpose**: Represents individual students within a class, displaying their profile, rank, total honor, and associated notes. It allows teachers to add, update, or delete notes for students, as well as assign badges to them. The component provides a visual representation of each student as a draggable "bubble" in a pool of students.
    - **Collaboration**: Works with **PoolOfStudents.tsx** to display the student information within the class pool. It integrates with **AuthContext.tsx** to ensure only authenticated users (teachers) can perform actions like editing student notes or assigning badges. Additionally, it communicates with **EditOptions.tsx** for editing and deleting notes, and uses **axios** to fetch and update badge data from the backend.
- **StudentFilter.tsx**
    - **Purpose**: Provides a filtering system to search and sort students based on various criteria, such as name, honor, role, and most used language. It allows users to select students and add them to a classroom.
    - **Collaboration**: Communicates with **PoolOfStudents.tsx** to filter the list of students displayed in the class pool. It interacts with **ClassroomContext.tsx** to fetch and update student data and allows teachers to add selected students to the classroom. It also uses **axios** to send requests to the backend for fetching and adding students.
- **StudentSearchBar.tsx**
    - **Purpose**: A search bar that allows users to search for students by name or other attributes.
    - **Collaboration**: Works with **StudentFilter.tsx** and **PoolOfStudents.tsx** to narrow down the displayed list of students.
- **TaskPreview.tsx**
    - **Purpose**: Displays a preview of tasks assigned to a class, showing basic information such as the task title and its lock date. Teachers can view additional task details like the lock date. Clicking on a task title navigates to the task description page.
    - **Collaboration**: Communicates with **ClassroomContext.tsx** to fetch the class-specific tasks. It does not directly interact with **TaskContext.tsx** as the tasks are fetched through API calls. It also uses **ErrorNotification.tsx** to display error messages if there is an issue fetching the tasks. Navigates to the task description page using **useNavigate** from **react-router-dom**.
- **classBody.tsx**
    - **Purpose**: This component displays the body of the class page, including class details, students, and task previews. It shows the current time, class working hours, and provides navigation options for tasks, leaderboards, and adding tasks (for teachers).
    - **Collaboration**: Integrates with **ClassProperties.tsx** to display class-specific details, **PoolOfStudents.tsx** to manage and display the students in the class, and **TaskPreview.tsx** to show a preview of tasks associated with the class. Works with **StudentFilter.tsx** to allow filtering students (visible only to teachers). Utilizes **useClassContext** to fetch classroom data and **useAuthStore** to manage user authentication and role-based access (e.g., teachers can add tasks). Additionally, it collaborates with **useNavigate** to enable navigation to the task creation page.

## createTask
- **CreateTask.tsx**
    - **Purpose**: Provides the main UI for creating new tasks, including entering task descriptions, requirements, and setting difficulty levels.
    - **Collaboration**: Works with **AuthContext.tsx** to ensure only authenticated users (e.g., teachers or admins) can access the page. Collaborates with **TaskContext.tsx** to add new tasks to the task list.
- **CreateTaskForm.tsx**
    - **Purpose**: A form within the **CreateTask.tsx** component where teachers or admins input the task details, such as the task title, difficulty, programming language, and problem type. It also allows the user to select which classes the task should be assigned to (if applicable).
    - **Collaboration**: Works with **CreateTask.tsx** to manage task creation, and communicates with **TaskContext.tsx** to store the task data. It integrates with **AddClassesOverlay.tsx** to allow the selection of classes for the task. Additionally, it uses **Dropdown.tsx** for selecting difficulty, programming language, and problem type.
- **CreateTaskTabs.tsx**
    - **Purpose**: Manages the tabs within the **CreateTask.tsx** page, allowing users to switch between various sections for creating or editing tasks, including the task description, initial code, solution, and unit tests. The component dynamically updates the content based on the active tab and programming language.
    - **Collaboration**: Works with **CreateTask.tsx** to toggle between task creation steps. Communicates with **TaskContext.tsx** to store and update task data (including task description, initial code, solution, and tests). It also interacts with the **TextEditor** and **CodeEditor** components to allow users to edit the task content based on the selected tab.

## docs
- **DocsPage.tsx**
    - **Purpose**: Displays documentation and tutorial content to users about how to create tasks and solve them. It provides a sidebar to navigate between available documents and renders the selected document content with support for syntax highlighting, markdown parsing, and navigation to specific headings within the document.
    - **Collaboration**: Fetches the structure of available documentation files from the backend API and renders them using **ReactMarkdown** with support for markdown extensions like **remark-gfm**. Integrates with **axios** to fetch documentation data and handles sidebar navigation for document selection. It collaborates with **useAuthStore** for user-related information (e.g., access control) and **useNavigate** for navigation. The component also dynamically adjusts the visibility of the sidebar and content area based on user interaction with the document structure.

## dropDown
- **Dropdown.tsx**
    - **Purpose**: Provides a dropdown menu that allows users to select options from a list. It is typically used for settings or options selection within the application, such as choosing difficulty levels or categories.
    - **Collaboration**: Works with various components like **CreateTaskForm.tsx** to handle the selection of options (e.g., difficulty, language) from the dropdown. It does not interact directly with **TaskContext.tsx** for task-related options, but it can be used within those contexts to select task-specific settings. It integrates with **useRef** and **useEffect** for handling dropdown visibility and closing the dropdown when clicking outside.
- **EditOptions.tsx**
    - **Purpose**: Provides a dropdown menu that allows users to edit or delete specific items, such as notes or other content. It provides options for editing and deleting through buttons that toggle visibility on click.
    - **Collaboration**: Works with **TaskWriterSidebar.tsx** to provide editing functionality for notes or tasks. It collaborates with the parent components to call the _onEdit_ and _onDelete_ functions passed as props, allowing for modification or removal of content. Does not directly interact with **TaskContext.tsx** but supports user interactions for managing task-related data.
- **SolutionTests.tsx**
    - **Purpose**: Displays the results of tests that validate the solutions provided by users for programming tasks. It shows the success rate, the number of passed and failed tests, and provides a toggleable view for test results.
    - **Collaboration**: Interacts with **CodeEditor.tsx** to track and display test results based on the user's code solution. It does not directly interact with **TaskContext.tsx**, but it receives data regarding test success and failure from the parent components and displays it. The component manages its internal state for tracking the test results and calculating the success rate.

## footer
- **footer.tsx**
    - **Purpose**: Displays the footer of the website with the company logo, a slogan, copyright information, and links to external resources like top programming language tutorials (C, Java, Python).
    - **Collaboration**: Typically used globally across the app, collaborating with all components that require footer information. It integrates with **useNavigate** to handle navigation to the **DocsPage** when the "Docs" section is clicked (though the section is currently commented out). The component does not interact directly with other specific contexts or components but is a static part of the app's layout.

## header
- **FullHeader.tsx**
    - **Purpose**: Displays the full header of the website, including the logo, navigation links, user profile options, notifications, and a hamburger menu for mobile devices. It handles user authentication by showing sign-up/login buttons for unauthenticated users and displaying the user's profile, points, and settings options for authenticated users.
    - **Collaboration**: Integrates with **AuthContext.tsx** to manage user authentication and profile data. It uses **useNavigate** to navigate between different pages, including the leaderboard and docs page. It collaborates with **NotificationInboxOverlay.tsx** for displaying notifications and **SettingsDropdown.tsx** for user settings. It also interacts with **BugReportOverlay.tsx** for reporting bugs. The hamburger menu (**HamburgerMenu.tsx**) is displayed on mobile devices, and it collaborates with **useState** to toggle visibility and handle navigation on smaller screens.
- **HamburgerMenu.tsx**
    - **Purpose**: Displays a mobile-friendly sidebar (hamburger menu) containing navigation links. It appears when the user clicks the hamburger icon and can be closed by clicking outside the menu or on the close button.
    - **Collaboration**: Collaborates with **useState** and **useRef** to manage the visibility of the menu and detect clicks outside the menu to close it. It integrates with **useNavigate** (via **Link** from _react-router-dom_ to navigate to different routes when a menu item is clicked. It receives a list of menu items as props and renders them as clickable links. It also interacts with the **triggerRef** to detect clicks outside the menu for closing functionality.
- **NotificationInboxOverlay.tsx**
    - **Purpose**: Displays a notification inbox overlay that shows a list of notifications for the user. It allows users to mark notifications as read or delete them. The overlay is dynamically positioned based on the reference to an anchor element (e.g., a bell icon).
    - **Collaboration**: Works with **AuthContext.tsx** to retrieve user-related data and with **axios** for fetching and updating notifications from the backend. It listens for outside clicks to close the overlay when the user clicks outside. It integrates with **useState** and **useEffect** to manage the position, width, and visibility of the overlay, and handles resizing to adapt to different screen sizes. It also interacts with **useNavigate** for navigation purposes and provides notification-related actions such as marking notifications as read and deleting them.
- **SettingsDropdown.tsx**
    - **Purpose**: Displays a dropdown menu with options for the user to navigate to their profile, settings page, or sign out. It is used to manage user settings and interactions from the dropdown.
    - **Collaboration**: Works with **AuthContext.tsx** for user authentication and handling the **logout** functionality. Uses **useNavigate** to navigate to the **profilePage** and **settingsPage**. It listens for clicks outside the dropdown to close the menu, using **useRef** and **useEffect** for managing visibility. It collaborates with **useAuthStore** to retrieve the current user's information and to trigger the logout process.

## homepage
- **HomepageBody.tsx**
    - **Purpose**: Provides the body content for the homepage, showcasing featured tasks and welcome messages.
    - **Collaboration**: Communicates with **TaskList.tsx** to display featured tasks and **LeaderboardPage.tsx** to show featured users.
- **desktopHeadline.tsx**
    - **Purpose**: Displays the main headline or introductory text on the homepage for users. It provides a motivational message or slogan to engage users upon visiting the homepage.
    - **Collaboration**: Works with **HomepageBody.tsx** to provide a consistent homepage experience. It serves as a visual and textual introduction to the platform, complementing the other content in the homepage layout.
- **MainButton.tsx**
    - **Purpose**: A button component used in the homepage to navigate users to key sections (e.g., tasks or registration). It includes an icon and hover text and checks if the user is authenticated before allowing access to restricted pages.
    - **Collaboration**: Works with **HomepageBody.tsx** to render buttons that navigate to different pages. It communicates with **AuthContext.tsx** to check the authentication status of the user and shows an error message via **ErrorNotification.tsx** if the user tries to access restricted pages without being logged in.

## leaderboard
- **Leaderboard.tsx**
    - **Purpose**: Displays the leaderboard with users ranked based on various criteria such as daily, weekly, completed problems, overall performance, and class-specific statistics. It allows users to select a specific class and view the leaderboard for that class.
    - **Collaboration**: Works with **AuthContext.tsx** to retrieve user authentication and profile data. Integrates with **Dropdown.tsx** to allow users to select a class for viewing class-specific leaderboard data. It fetches leaderboard data through **axios** from the backend API, based on the active tab (e.g., Daily, Weekly, Completed Problems, Classes). Collaborates with **useNavigate** for navigating to user profile pages when a user's name is clicked.

## listOfTasks
- **ListOfTasks.tsx**
    - **Purpose**: Displays a comprehensive list of tasks available to users, with the ability to filter tasks based on different criteria such as difficulty, problem type, language, and popularity. It also allows for searching and navigating to task creation pages.
    - **Collaboration**: Works with **TaskContext.tsx** to manage task data and interact with the backend API to fetch tasks based on user-selected filters. It integrates with **TaskFilters.tsx** to allow users to filter tasks by various attributes like difficulty, problem type, and language. It also interacts with **TaskComponent.tsx** to display individual task details and handles search functionality within the task list.
- **TaskComponent.tsx**
    - **Purpose**: Represents an individual task in the task list, displaying details such as the title, difficulty, author, available languages, and the number of likes and dislikes. It provides functionality for users to vote (upvote or downvote), edit, delete, and verify tasks, depending on the user's role (teacher, student, or admin).
    - **Collaboration**: Works with **ListOfTasks.tsx** to render individual tasks in the list. It communicates with **TaskContext.tsx** to handle task-related actions like liking, disliking, verifying, or deleting tasks. The component also integrates with **AuthContext.tsx** to ensure that actions like editing and deleting tasks are only available to authorized users (e.g., the task author, teachers, or admins). It uses **axios** to interact with the backend API to perform voting, verification, and deletion of tasks.
- **TaskFilter.tsx**
    - **Purpose**: Provides a comprehensive filtering system to search and sort tasks based on various criteria, such as difficulty, problem type, programming language, and task status (e.g., upvoted, downvoted, finished). It also allows users to reset the filters and toggle between different sections.
    - **Collaboration**: Works with **ListOfTasks.tsx** to filter and display tasks based on user-selected filters. It communicates with **TaskContext.tsx** to manage task filtering and sorting options. Additionally, it integrates with **Dropdown.tsx** to allow users to select filter options and **SearchBar.tsx** for searching tasks.

## overlay
- **CommentOverlay.tsx**
    - **Purpose**: Displays an overlay where users can write, edit, view, and reply to comments about a task or post. The overlay provides functionality for voting on comments, collapsing replies, and submitting new comments or replies.
    - **Collaboration**: Collaborates with **TaskDetail.tsx** to allow commenting on tasks and **TaskContext.tsx** to manage comment data. It interacts with **axios** for fetching, posting, and updating comments on the backend. The component handles comment actions such as editing, deleting, and replying, and dynamically updates the UI based on user input and interactions.
- **ErrorNotification.tsx**
    - **Purpose**: Displays notifications for errors, such as invalid actions or failed requests. It shows a message and provides a button to close the notification.
    - **Collaboration**: Works globally with all components to handle errors and notify users accordingly. It receives the error message and an _onClose_ function as props to manage the visibility of the error notification.
- **AddClassesOverlay.tsx**
    - **Purpose**: Displays an overlay for selecting available classes and defining a time interval for a task. It allows users to select multiple classes, choose a date range, and set start and end times for the task.
    - **Collaboration**: Collaborates with **TaskContext.tsx** to manage task-related data, such as selected classes and time intervals. It works with **axios** to fetch classroom time intervals from the backend API and updates the task data accordingly. It also interacts with **DatePicker** from _react-datepicker_ to allow users to select date ranges and times. The overlay is used within task creation or editing workflows, and its data is saved using the _onSave_ callback passed from parent components.
- **bugReportOverlay.tsx**
    - **Purpose**: Allows users to submit bug reports related to the platform by providing a text area for description and buttons for submitting or canceling the report.
    - **Collaboration**: Works with **ErrorNotification.tsx** to display notifications related to the success or failure of the bug report submission. It does not directly interact with other components but is used to capture and submit bug feedback to the backend via the _onSubmit_ callback.
- **confirmAddingStudents.tsx**
    - **Purpose**: Displays a confirmation overlay when users attempt to add students to a class. It prompts the user with a message and provides confirm and cancel buttons for the action.
    - **Collaboration**: Works with **ClassroomContext.tsx** and **addClassesOverlay.tsx** to manage student additions. It handles the user interaction for confirming or canceling the process of adding students to a class.

## profile
- **PreviewClasses.tsx**
    - **Purpose**: Previews the classes that a user is enrolled in, showing relevant information such as class name and schedule (start and end times). It allows users to click on a class to view more details.
    - **Collaboration**: Works with **ClassroomContext.tsx** to fetch class-related data. It collaborates with **UserProfile.tsx** to show the user's class progress and provide links to individual class pages for more detailed information.
- **profileBody.tsx**
    - **Purpose**: Displays the main body of the user’s profile page, including their profile picture, username, badges, and various statistics such as completed tasks, acquired points, and most used programming language. It allows users to upload a new profile picture and select a badge.
    - **Collaboration**: Works with **AuthContext.tsx** to retrieve and display the current user's data, including statistics and profile information. It integrates with **LeaderboardPage.tsx** to show user rankings. The component also collaborates with **PreviewClasses.tsx** to display the user's enrolled classes. It interacts with **axios** to fetch user data, badges, and profile pictures from the backend.
- **projectCardProfile.tsx**
    - **Purpose**: Displays individual projects or tasks within the user’s profile, showcasing completed tasks. It includes a carousel to navigate through available task categories and allows users to view details of each category by clicking a button.
    - **Collaboration**: Works with **profileBody.tsx** to display tasks and projects related to the user. It interacts with **axios** to fetch task list data and uses **useNavigate** for navigation to detailed task views. The component dynamically adjusts the view based on screen size (mobile vs. desktop).

## searchbar
- **SearchBar.tsx**
    - **Purpose**: A search bar component that allows users to find specific tasks or users. It provides an input field for typing search queries and includes a clickable search icon to trigger the search action.
    - **Collaboration**: Works with **TaskList.tsx** and **UserProfile.tsx** to filter tasks or users based on the search input. It accepts _onChange_, _onKeyDown_, and _onSearch_ props for managing input changes, keyboard events, and search actions, respectively. It is used to trigger search functionalities when the user interacts with the search icon or presses "Enter".

## settings
- **settingsBody.tsx**
    - **Purpose**: Displays the main settings page where users can adjust their account preferences, such as changing their username, email, password, and privacy settings (profile visibility and allowing comments). It also provides an option to delete the account permanently.
    - **Collaboration**: Works with **AuthContext.tsx** to manage user authentication and updates the user's profile information through API calls. The component interacts with **axios** for sending HTTP requests to update or delete account information. It allows users to configure their account settings and preferences and handle account deletion with a confirmation prompt.

## solutions
- **SolutionsBox.tsx**
    - **Purpose**: Displays a box containing a user's submitted solution for a task, including the solution's code snippet, the author's name, the number of comments and likes, and test results. It allows users to interact with the solution by liking it and viewing or adding comments.
    - **Collaboration**: Works with **Solutions.tsx** to list and manage submitted solutions. It uses **axios** to handle interactions such as liking a solution and updating the number of likes. It integrates with **SolutionTests.tsx** to display test results (successful and total tests) related to the solution. The component also communicates with **CommentOverlay.tsx** to allow users to view and add comments for the solution. It uses **Prism.js** for syntax highlighting of the code snippet.

## taskDescription
- **TaskDescription.tsx**
    - **Purpose**: Displays detailed information about a task, including its description, requirements, and potential solutions.
    - **Collaboration**: Communicates with **TaskContext.tsx** to display task details.

## taskWriter
- **TaskWriter.tsx**
    - **Purpose**: Provides a UI for writing and submitting tasks, used primarily by instructors.
    - **Collaboration**: Collaborates with **TaskContext.tsx** to manage task creation and editing.
- **Solutions.tsx**
    - **Purpose**: Displays a list of solutions submitted by users for a specific task, including the code snippet, author, number of comments, likes, and test results. It also allows users to search for solutions and click on a solution to view and interact with its comments.
    - **Collaboration**: Works with **SolutionsBox.tsx** to display each solution in a list format. It communicates with the backend via **axios** to fetch the solutions for a specific task. The component uses **SearchBar.tsx** to allow users to search for solutions based on a query. It interacts with **CommentOverlay.tsx** to allow users to view and comment on a selected solution. The component also manages the state for the currently selected solution to trigger the comment overlay.

## textEditors
- **CodeEditor.tsx**
    - **Purpose**: A live code editor for solving programming tasks, with syntax highlighting, real-time feedback, and the ability to navigate code with line numbers. It supports indentation with tabs and allows users to edit and submit code solutions.
    - **Collaboration**: Works with **TaskDetail.tsx** and **TaskContext.tsx** to ensure users can submit their solutions for the specific task they are working on. The component uses **Prism.js** to highlight code syntax in various programming languages and provides a textarea where users can input their solutions. It also handles real-time line highlighting, tab indentation, and maintains the current cursor position.
- **TextEditor.tsx**
    - **Purpose**: A simple text editor used for writing or editing text-based tasks or descriptions. It includes a toolbar with options to format the text (e.g., bold, italic, underline, list) and insert links and images. It also provides a preview mode to render the markdown text as formatted content.
    - **Collaboration**: Works with **TaskContext.tsx** to handle the text input related to tasks. The editor allows for easy formatting of task descriptions using markdown syntax. It also integrates with **ReactMarkdown** to display a live preview of the formatted text. The component manages the text state and updates the value through the _onChange_ function passed as a prop.

## verification
- **2fa.tsx**
    - **Purpose**: Handles the two-factor authentication (2FA) process for users after registration. It prompts the user to enter a verification code sent to their email and provides options for resending the verification code. It also manages a timer for the code expiration and ensures the code is correctly validated.
    - **Collaboration**: Works with **AuthContext.tsx** to verify the user’s identity and update the authentication status. The component interacts with the backend API via **axios** to send the verification code and check the user's input. It also manages the state for the verification process, including code input, countdown timer, and error handling.
- **RegistrationConfirm.tsx**
    - **Purpose**: Confirms successful registration and guides users to log in. It informs users that their account has been successfully created and provides a button to return to the home page or log in.
    - **Collaboration**: Works with **AuthContext.tsx** to finalize the registration process. It redirects the user to the **Login.tsx** page after the user confirms the action. The component serves as a confirmation step in the registration workflow.
- **loginForm.tsx**
    - **Purpose**: Handles the login form for users to authenticate and log into the platform. It includes input fields for the user's email and password, with an option to toggle password visibility. It also provides a Single Sign-On (SSO) login option.
    - **Collaboration**: Works with **AuthContext.tsx** to authenticate the user and handles the login process. Upon successful login, it redirects the user to the **Homepage.tsx**. It also collaborates with **axios** for making login API requests and handles error states, such as missing credentials or failed authentication.
- **registrationForm.tsx**
    - **Purpose**: Manages the registration form for new users, allowing them to create an account by entering their name, email, and password. The form includes input validation to ensure the fields are filled and that the password meets the required complexity criteria. It also allows users to toggle password visibility and submit the form to complete registration.
    - **Collaboration**: Works with **AuthContext.tsx** to update the authentication state after registration. Upon successful registration, the user is redirected to the **2fa.tsx** page for two-factor authentication. The component also handles Single Sign-On (SSO) login by redirecting users to the backend for authentication via **SSO**.

---
##  Global Styles 
-  global.css : Contains the global styles for the application, including color schemes, typography, and layout settings.
-  index.css : Additional styling for basic layout elements and common components.
-  Collaboration : These styles are applied across all components in the application to maintain a consistent visual design.

## ($) Libraries and Frameworks Used
The frontend is developed using the following technologies:

- **React.js**: A JavaScript library for building user interfaces in a component-based architecture.
- **React Router**: For handling navigation and routing between different views in the application.
- **Axios**: A promise-based HTTP client for making API requests to the backend.
- **Prism.js**: Syntax highlighter for code snippets.
- **React Markdown**: A library to render Markdown content in React components.
- **React Datepicker**: A library for selecting dates in forms.
- **React Context API**: For global state management across different components.
- **React Hooks**: A set of hooks for managing state and lifecycle in functional components.
- **CSS Modules**: A CSS feature to locally scope styles to individual components.
- **React-Portal**: A feature to render content outside the parent component's DOM hierarchy.


## ($) Error Handling and Validation

### ($) Form Validation
The frontend utilizes  React Hook Form  for managing form validation. This ensures that all user inputs, such as registration, login, and task creation forms, are validated before submission. The form validation checks include:

-  Required Fields : Ensuring that necessary fields such as email, password, and task descriptions are filled out.
-  Email Format Validation : Validates that the email entered is in the correct format.
-  Password Strength : Checks if the password meets the required strength criteria (e.g., minimum length, inclusion of numbers and special characters).

### ($) Error Handling
The frontend uses  Axios  for making HTTP requests to the backend. In case of a failed request (e.g., invalid credentials, server error), errors are caught and displayed to the user through appropriate notifications:

-  Authentication Errors : If the user fails to log in or register due to incorrect credentials or expired sessions, a message is displayed informing the user of the issue.
-  Form Submission Errors : If there are any issues during form submission (e.g., task creation fails), an error message is shown, prompting the user to correct the problem.
-  API Errors : If an API request fails (e.g., server down or network issue), the user is informed with a user-friendly error message.

These error messages are displayed using  toast notifications  or inline error text, making sure users are clearly informed of any issues that need their attention.

---

### ($) Example Error Message Flow
1.  Login Failure : User submits incorrect credentials. The app displays "Invalid email or password. Please try again."
2.  Task Creation Failure : User attempts to create a task with missing information. The app shows "All fields are required to create a task."
3.  API Request Failure : If the backend is down, the app shows "Unable to connect to the server. Please try again later."

### ($) User-Friendly Error Handling
The application ensures that errors are communicated to users in a non-intrusive way, ensuring a smooth user experience even in case of failures.

## ($) Responsive Design and Mobile Optimization

### ($) Global Styles
The frontend of the Kodin platform is fully responsive, ensuring a smooth user experience across various devices and screen sizes. This is achieved through the use of  CSS media queries  and responsive design principles.

### ($) Media Queries
Media queries are employed in the  global.css  and  index.css  files to adjust the layout based on the screen size. The app ensures that:

- The layout adapts for smaller screens (e.g., mobile phones and tablets) by adjusting columns, fonts, and button sizes.
- Elements like navigation menus, task cards, and input fields are resized and repositioned to fit different screen sizes.

#### Example of Media Queries:
   css
/* For screens smaller than 768px (tablets and mobile devices) */
@media (max-width: 768px) {
  .header {
    display: none; /* Hides the header for mobile screens */
  }

  .task-list {
    flex-direction: column; /* Stacks task list items vertically */
  }

  .task-card {
    width: 100%; /* Makes task cards take full width */
  }
}
   

}

## ($) Mobile Optimization

The app is optimized for mobile devices by adjusting the following:

    Navigation Menu: A collapsible menu is used on mobile devices, reducing clutter and ensuring easy access to different sections of the app.

    Touch Gestures: Components are optimized for touch interactions, including swipe gestures on task lists and buttons that are easy to tap on smaller screens.

    Font Sizes and Buttons: Font sizes and button heights are dynamically adjusted to ensure readability and accessibility on all devices.


## ($) State Management

### ($) React Context API
The frontend of Kodin uses  React Context API  for managing and sharing state across components. The primary contexts in use are:

-  AuthContext : Manages the authentication state of the user. It stores the user's authentication token and status (logged in or logged out).
-  ClassroomContext : Handles data related to classrooms, such as tasks, students, and teachers.
-  TaskContext : Manages task-related data, including fetching, creating, and updating tasks.

These contexts are provided at the root of the app and accessed by child components through  React's useContext hook . This approach allows for a clean and efficient way to pass data across deeply nested components without having to prop-drill (pass data through every intermediate component).

### ($) Data Flow Example
When a user logs in:
1. The  AuthContext  updates the authentication status.
2. The app checks if the user is logged in and fetches data (e.g., tasks, user profile) from the backend.
3. The  TaskContext  updates the UI to display tasks relevant to the user.
4. If Redux is used, it might dispatch an action to update the Redux store with the user's data and authentication status.

### ($) State Management Libraries Used:
-  React Context API : Built-in state management solution in React.
-  Redux : For more complex state management (optional in this project).
-  Redux Toolkit : Simplifies Redux logic and integrates with React.

## ($) API Calls

The frontend communicates with the backend via API requests. These requests allow the frontend to fetch data, such as the list of tasks, user profiles, and leaderboard information. Below are some common API calls used in the Kodin platform.

###  1. Get Task List
-  Endpoint :  /api/tasks 
-  Method :  GET 
-  Description : Fetches a list of tasks available to the user.
-  Response :
```json
[
    {
      "id": "1",
      "title": "Task 1",
      "description": "Solve this basic problem.",
      "difficulty": "Easy",
      "status": "Open"
    },
    {
      "id": "2",
      "title": "Task 2",
      "description": "Intermediate level task.",
      "difficulty": "Medium",
      "status": "Open"
    }
]
```

###  2. Submit Task Solution
-  Endpoint :  /api/tasks/{id}/submit 
-  Method :  POST 
-  Description : Submits the solution for a specific task.
-  Request Body: :
```json
{
  "solution": "function solve() { return 42; }"
}
 ```

-  Response :

```json
{
  "status": "Success",
  "message": "Your solution has been submitted for review."
}
```
These API calls are made using Axios in the frontend, which handles HTTP requests and responses. Each API call is typically triggered by user actions, such as viewing a task or submitting a solution.

## ($) User Experience Enhancements

- **Responsive Design**: The application is optimized for all devices, from desktops to mobile phones, using flexible layouts that adapt to different screen resolutions.
- **Interactive Feedback**: Users receive immediate feedback on their actions, such as form submission, button clicks, or changes in settings.
- **Form Validation & Error Messages**: All forms have robust input validation, and users receive clear, understandable error messages for invalid inputs.
- **Tooltips & Help Texts**: The application includes tools like tooltips and help texts that assist users in understanding what is required to perform specific actions.
- **Loading Indicators**: For longer-running actions, such as loading data from the backend, loading indicators are used to clearly show users that the process is ongoing.
- **Keyboard Navigation**: The application supports keyboard shortcuts and navigation to improve accessibility and convenience when using the platform.

## ($) Security Considerations

## ($) Performance Optimizations

## ($) Build & Deployment Process