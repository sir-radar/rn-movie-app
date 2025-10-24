<h3 align="center">React Native Movie App</h3>

   <div align="center">
     This Repository is a Full Stack Movie App using React Native, Expo, Appwrite, themoviedb API, and Tailwind CSS.
   </div>
</div>

## <a name="tech-stack">⚙️ Tech Stack</a>

- React Native
- Expo
- Appwrite
- Themoviedb API
- Tailwind CSS

## <a name="features">🔋 Figma Design</a>

- [Design](https://www.figma.com/design/c6NHYQem8G59odVSijIjl2/Movie-App-w--React-Native?node-id=2-2&p=f)

## <a name="features">🔋 Features</a>

👉 **Home Screen**: Display trending and latest movies.

👉 **Movie Search Screen**: Simple search for movies.

👉 **Movie Details Screen**: See all details about a movie.

## <a name="quick-start">🤸 Quick Start</a>

Follow these steps to set up the project locally on your machine.

**Prerequisites**

Make sure you have the following installed on your machine:

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/en)
- [npm](https://www.npmjs.com/) (Node Package Manager)

**Cloning the Repository**

```bash
git clone https://github.com/sir-radar/rn-movie-app.git
cd rn-movie-app
```

**Installation**

Install the project dependencies using npm:

```bash
npm install
```

**Set Up Environment Variables**

Create a new file named `.env` in the root of your project and add the following content:

```env
EXPO_PUBLIC_MOVIE_API_KEY=

EXPO_PUBLIC_APPWRITE_PROJECT_ID=
EXPO_PUBLIC_APPWRITE_DATABASE_ID=
EXPO_PUBLIC_APPWRITE_TABLE_ID=

```

Replace the placeholder values with your actual Themoviedb and Appwrite credentials. You can
obtain these credentials by signing up on
the [Themoviedb](https://www.themoviedb.org/) and [Appwrite](https://appwrite.io/) websites respectively.

**Running the Project**

```bash
npx expo start
```

Download the [Expo Go](https://expo.dev/go) app and Scan the QR code on your respective device to view the project.
