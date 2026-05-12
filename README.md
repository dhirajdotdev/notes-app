# Notes App 📝

A beautiful and responsive React Native notes application built with Expo. This app allows users to create, view, and search through their notes with a clean, modern interface that supports both light and dark themes.

## Features

- ✨ **Create and manage notes** - Add new notes with titles and content
- 🔍 **Search functionality** - Find notes quickly by title or content
- 🌙 **Dark/Light theme** - Automatic system theme detection with manual toggle
- 📱 **Responsive design** - Optimized for both mobile and tablet devices
- 🎨 **Modern UI** - Clean design with smooth animations and press effects
- 📸 **Beautiful editor** - Image background with overlay for note creation
- ⌨️ **Keyboard handling** - Smart keyboard avoiding for better UX

## Components Used

### React Native Components
- `SafeAreaView` - Ensures content is displayed within safe area boundaries
- `View` - Basic container component for layout
- `Text` - Displays text with custom styling
- `TextInput` - Input fields for search and note creation
- `Pressable` - Touchable components with press feedback
- `FlatList` - Efficient list rendering for notes
- `ImageBackground` - Background image in the note editor
- `KeyboardAvoidingView` - Handles keyboard appearance and positioning
- `StatusBar` - Custom status bar styling

### Hooks Used
- `useState` - State management for theme, notes, search, and UI states
- `useMemo` - Optimized filtering of notes based on search input
- `useColorScheme` - Detects system theme preference
- `useWindowDimensions` - Responsive design based on screen width

## UI Enhancements

- **Theme System**: Complete light/dark theme implementation with consistent color schemes
- **Responsive Layout**: Two-column grid on tablets, single column on mobile devices
- **Interactive Elements**: Press animations with opacity and scale effects
- **Expandable Cards**: Notes can be expanded to show full content or collapsed to preview
- **Visual Hierarchy**: Proper spacing, typography, and color contrast
- **Smooth Transitions**: Animated state changes and press feedback
- **Image Integration**: Professional background image in the note creation screen
- **Accessibility**: Proper contrast ratios and touch target sizes

## Getting Started

1. Install dependencies
   ```bash
   npm install
   ```

2. Start the development server
   ```bash
   npx expo start
   ```

3. Open the app in:
   - [Development build](https://docs.expo.dev/develop/development-builds/introduction/)
   - [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
   - [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
   - [Expo Go](https://expo.dev/go)

## Project Structure

```
src/
  app/
    _layout.tsx    # App layout and navigation
    index.tsx      # Main notes screen and editor
assets/
  expo.icon/      # App icons
  images/         # Static images
```

## Technologies Used

- **React Native** - Cross-platform mobile development
- **Expo** - Development platform and tools
- **TypeScript** - Type-safe JavaScript
- **React Native Safe Area Context** - Safe area handling
- **Expo Status Bar** - Status bar customization

## Development

This project uses [file-based routing](https://docs.expo.dev/router/introduction) with Expo Router. Edit files in the `src/app/` directory to modify the app.
