# WiseMon

**WiseMon** is a comprehensive web application designed to assist users in managing their finances effectively. It offers personalized financial guidance and an intuitive expense tracking system, empowering users to make informed financial decisions and maintain control over their spending habits.

## Features

- **Personalized Financial Guidance**: Receive tailored advice based on your financial goals and spending patterns.
- **Expense Tracking**: Monitor your daily, weekly, and monthly expenses with detailed categorization.
- **Budget Management**: Set budgets for different categories and track your adherence in real-time.
- **Financial Reports**: Generate comprehensive reports to visualize your financial health over time.
- **User Authentication**: Secure login and registration system to protect your financial data.

## Live Demo

Experience WiseMon firsthand by visiting our live demo: [wise-mon.vercel.app](https://wise-mon.vercel.app)

# Tech Stack

WiseMon is built using modern web technologies:

- **Frontend**: React.js

- **Backend** : Node.js, Express.js

- **Database**: MongoDB

- **Browser Extension**: Manifest V3, JavaScript, HTML, CSS

## Installation

To run WiseMon locally, follow these steps:

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/kush34/WiseMon.git
   ```


2. **Navigate to the Project Directory**:
   ```bash
   cd WiseMon
   ```


3. **Install Backend Dependencies**:
   ```bash
   cd backend
   npm install
   ```


4. **Install Frontend Dependencies**:
   ```bash
   cd ../frontend
   npm install
   ```


5. **Set Up Environment Variables**:
   - Create a `.env` file in both the `backend` and `frontend` directories.

6. **Start the Development Servers**:
   - **Backend**:
     ```bash
     cd ../backend
     npm start
     ```
   - **Frontend**:
     ```bash
     cd ../frontend
     npm run dev
     ```

The application should now be running locally.

## Theming

Colors are defined once as shadcn-style CSS variables in
`frontend/src/index.css` (Tailwind v4 `@theme inline` tokens). Components use
semantic utilities such as `bg-background`, `bg-card`, `text-foreground`,
`text-muted-foreground`, `border-border` and `bg-primary` instead of raw
palette classes like `bg-zinc-900` or `text-white`.

- Light values live on `:root`, dark overrides on `.dark`.
- `frontend/src/components/theme-provider.jsx` persists the preference
  (`light` / `dark` / `system`) in `localStorage.wisemon-theme` and toggles the
  `.dark` class on `<html>`, following OS changes when set to `system`.
- `frontend/src/components/theme-toggle.jsx` is the sun/moon switch used in the
  navbar, sidebar, mobile navigation and auth screens.
- `frontend/index.html` applies the saved theme before React mounts to avoid a
  flash of the wrong color scheme.
- Chart.js cannot read CSS variables, so `frontend/src/lib/theme-colors.js`
  resolves the `--chart-*` tokens and re-renders charts when the theme changes.

To add a color, define `--my-token` in both `:root` and `.dark`, expose it as
`--color-my-token` inside `@theme inline`, then use `bg-my-token` /
`text-my-token`.

## Usage

1. **Register an Account**: Sign up with your email and create a secure password.
2. **Log In**: Access your account using your credentials.
3. **Set Up Your Profile**: Input your financial goals and preferences.
4. **Track Expenses**: Add and categorize your expenses regularly.
5. **Monitor Budgets**: Set budgets for different categories and monitor your spending.

## Contributing

We welcome contributions to enhance WiseMon. To contribute:

1. **Fork the Repository**: Click on the 'Fork' button at the top right of this page.
2. **Clone Your Fork**:
   ```bash
   git clone https://github.com/your-username/WiseMon.git
   ```

3. **Create a New Branch**:
   ```bash
   git checkout -b feature/YourFeatureName
   ```

4. **Make Your Changes**: Implement your feature or fix.
5. **Commit Changes**:
   ```bash
   git commit -m 'Add some feature'
   ```

6. **Push to Your Branch**:
   ```bash
   git push origin feature/YourFeatureName
   ```

7. **Create a Pull Request**: Navigate to the original repository and click on 'New Pull Request'.

---

*Empower your financial journey with WiseMon.* 
