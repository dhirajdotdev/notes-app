import { StatusBar } from "expo-status-bar";
import { useMemo, useState } from "react";
import {
  FlatList,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  useColorScheme,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const lightTheme = {
  background: "#F8FAFC",
  card: "#FFFFFF",
  text: "#0F172A",
  secondaryText: "#64748B",
  border: "#E2E8F0",
  primary: "#6366F1",
  shadow: "#CBD5E1",
};

const darkTheme = {
  background: "#020617",
  card: "#0F172A",
  text: "#F8FAFC",
  secondaryText: "#94A3B8",
  border: "#1E293B",
  primary: "#818CF8",
  shadow: "#000000",
};

const starterNotes = [
  {
    id: "1",
    title: "React Native UI",
    content:
      "Build clean mobile interfaces with proper spacing, hierarchy and responsive layouts. Use React Native components and APIs to create a native feel. Make sure to test your app on different devices and screen sizes.",
    date: "12 May 2026",
  },
  {
    id: "2",
    title: "Blog Ideas",
    content:
      "Write about how reconciliation works internally inside React Virtual DOM.",
    date: "11 May 2026",
  },
  {
    id: "3",
    title: "Meeting Notes",
    content:
      "Discuss authentication flow, API structure and state management patterns.",
    date: "10 May 2026",
  },
];

const baseCard = {
  borderRadius: 28,
  borderWidth: 1,
  padding: 20,
};

export default function Index() {
  const systemTheme = useColorScheme();

  const [isDarkMode, setIsDarkMode] = useState(systemTheme === "dark");

  const [notes, setNotes] = useState(starterNotes);

  const [search, setSearch] = useState("");

  const [expandedId, setExpandedId] = useState(null);

  const [showEditor, setShowEditor] = useState(false);

  const [title, setTitle] = useState("");

  const [content, setContent] = useState("");

  const { width } = useWindowDimensions();

  const isTablet = width >= 768;

  const theme = isDarkMode ? darkTheme : lightTheme;

  const filteredNotes = useMemo(() => {
    return notes.filter((note) => {
      const value = search.toLowerCase();

      return (
        note.title.toLowerCase().includes(value) ||
        note.content.toLowerCase().includes(value)
      );
    });
  }, [notes, search]);

  const saveNote = () => {
    if (!title.trim() || !content.trim()) {
      return;
    }

    const newNote = {
      id: Date.now().toString(),
      title,
      content,
      date: new Date().toLocaleDateString(),
    };

    setNotes((prev) => [newNote, ...prev]);

    setTitle("");
    setContent("");

    setShowEditor(false);
  };

  const renderItem = ({ item }) => {
    const isExpanded = expandedId === item.id;

    return (
      <Pressable
        onPress={() =>
          setExpandedId((prev) => (prev === item.id ? null : item.id))
        }
        style={({ pressed }) => [
          styles.noteCard,
          {
            backgroundColor: theme.card,
            borderColor: theme.border,
            width: isTablet ? "48%" : "100%",
            opacity: pressed ? 0.92 : 1,
            transform: [
              {
                scale: pressed ? 0.99 : 1,
              },
            ],
            shadowColor: theme.shadow,
          },
        ]}
      >
        <View style={styles.noteTop}>
          <Text
            style={[
              styles.noteTitle,
              {
                color: theme.text,
              },
            ]}
          >
            {item.title}
          </Text>

          <View
            style={[
              styles.dateBadge,
              {
                backgroundColor: theme.primary,
              },
            ]}
          >
            <Text style={styles.dateText}>{item.date}</Text>
          </View>
        </View>

        <Text
          numberOfLines={isExpanded ? undefined : 3}
          style={[
            styles.noteContent,
            {
              color: theme.secondaryText,
            },
          ]}
        >
          {item.content}
        </Text>

        <Text
          style={[
            styles.expandText,
            {
              color: theme.primary,
            },
          ]}
        >
          {isExpanded ? "Show Less" : "Read More"}
        </Text>
      </Pressable>
    );
  };

  return (
    <>
      <StatusBar style={isDarkMode ? "light" : "dark"} />

      <SafeAreaView
        style={[
          styles.container,
          {
            backgroundColor: theme.background,
          },
        ]}
      >
        {!showEditor ? (
          <>
            <View style={styles.header}>
              <View>
                <Text
                  style={[
                    styles.heading,
                    {
                      color: theme.text,
                    },
                  ]}
                >
                  My Notes
                </Text>

                <Text
                  style={[
                    styles.subHeading,
                    {
                      color: theme.secondaryText,
                    },
                  ]}
                >
                  Capture your ideas beautifully
                </Text>
              </View>

              <Pressable
                onPress={() => setIsDarkMode((prev) => !prev)}
                style={({ pressed }) => [
                  styles.themeButton,
                  {
                    backgroundColor: theme.card,
                    borderColor: theme.border,
                    opacity: pressed ? 0.8 : 1,
                  },
                ]}
              >
                <Text style={styles.themeIcon}>{isDarkMode ? "🌙" : "☀️"}</Text>
              </Pressable>
            </View>

            <TextInput
              placeholder="Search notes..."
              placeholderTextColor={theme.secondaryText}
              value={search}
              onChangeText={setSearch}
              style={[
                styles.searchInput,
                {
                  backgroundColor: theme.card,
                  borderColor: theme.border,
                  color: theme.text,
                },
              ]}
            />

            <Pressable
              onPress={() => setShowEditor(true)}
              style={({ pressed }) => [
                styles.createButton,
                {
                  backgroundColor: theme.primary,
                  opacity: pressed ? 0.9 : 1,
                },
              ]}
            >
              <Text style={styles.createButtonText}>+ Create New Note</Text>
            </Pressable>

            <FlatList
              data={filteredNotes}
              keyExtractor={(item) => item.id}
              renderItem={renderItem}
              numColumns={isTablet ? 2 : 1}
              key={isTablet ? "tablet" : "mobile"}
              columnWrapperStyle={isTablet ? styles.columnWrapper : null}
              contentContainerStyle={styles.listContainer}
              showsVerticalScrollIndicator={false}
            />
          </>
        ) : (
          <KeyboardAvoidingView
          style={{flex: 1}}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          >
            <ImageBackground
              source={{
                uri: "https://images.pexels.com/photos/6991842/pexels-photo-6991842.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
              }}
              style={styles.editorHeader}
              imageStyle={styles.editorImage}
            >
              <View style={styles.overlay} />

              <View style={styles.editorTop}>
                <Pressable
                  onPress={() => setShowEditor(false)}
                  style={({ pressed }) => [
                    styles.editorAction,
                    {
                      opacity: pressed ? 0.8 : 1,
                    },
                  ]}
                >
                  <Text style={styles.editorActionText}>Back</Text>
                </Pressable>

                <Pressable
                  onPress={saveNote}
                  style={({ pressed }) => [
                    styles.editorAction,
                    {
                      backgroundColor: "#FFFFFF",
                      opacity: pressed ? 0.8 : 1,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.editorActionText,
                      {
                        color: "#0F172A",
                      },
                    ]}
                  >
                    Save
                  </Text>
                </Pressable>
              </View>

              <View>
                <Text style={styles.editorHeading}>Create New Note</Text>

                <Text style={styles.editorSubHeading}>
                  Write down your thoughts and ideas
                </Text>
              </View>
            </ImageBackground>

            <View
              style={[
                styles.editorContent,
                {
                  backgroundColor: theme.background,
                },
              ]}
            >
              <TextInput
                placeholder="Note title"
                placeholderTextColor={theme.secondaryText}
                value={title}
                onChangeText={setTitle}
                style={[
                  styles.titleInput,
                  {
                    backgroundColor: theme.card,
                    borderColor: theme.border,
                    color: theme.text,
                  },
                ]}
              />

              <TextInput
                placeholder="Start writing here..."
                placeholderTextColor={theme.secondaryText}
                multiline
                textAlignVertical="top"
                value={content}
                onChangeText={setContent}
                style={[
                  styles.contentInput,
                  {
                    backgroundColor: theme.card,
                    borderColor: theme.border,
                    color: theme.text,
                    minHeight: isTablet ? 380 : 260,
                  },
                ]}
              />
            </View>
          </KeyboardAvoidingView>
        )}
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },

  header: {
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  heading: {
    fontSize: 34,
    fontWeight: "800",
    letterSpacing: -1,
  },

  subHeading: {
    marginTop: 6,
    fontSize: 15,
    lineHeight: 22,
  },

  themeButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  themeIcon: {
    fontSize: 22,
  },

  searchInput: {
    marginTop: 28,
    borderWidth: 1,
    borderRadius: 22,
    paddingHorizontal: 18,
    paddingVertical: 16,
    fontSize: 16,
  },

  createButton: {
    marginTop: 20,
    paddingVertical: 18,
    borderRadius: 22,
    alignItems: "center",
  },

  createButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  listContainer: {
    paddingTop: 24,
    paddingBottom: 40,
  },

  columnWrapper: {
    justifyContent: "space-between",
  },

  noteCard: StyleSheet.compose(baseCard, {
    marginBottom: 18,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 3,
  }),

  noteTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 14,
  },

  noteTitle: {
    flex: 1,
    fontSize: 20,
    fontWeight: "700",
    paddingRight: 12,
    lineHeight: 28,
  },

  dateBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
  },

  dateText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "700",
  },

  noteContent: {
    fontSize: 15,
    lineHeight: 26,
  },

  expandText: {
    marginTop: 18,
    fontSize: 14,
    fontWeight: "700",
  },

  editorWrapper: {
    flex: 1,
  },

  editorHeader: {
    height: 260,
    padding: 22,
    justifyContent: "space-between",
  },

  editorImage: {
    borderRadius: 32,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.35)",
    borderRadius: 32,
  },

  editorTop: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  editorAction: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 18,
  },

  editorActionText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },

  editorHeading: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "800",
    letterSpacing: -1,
  },

  editorSubHeading: {
    color: "#E2E8F0",
    marginTop: 8,
    fontSize: 15,
    lineHeight: 22,
  },

  editorContent: {
    flex: 1,
    paddingTop: 26,
    gap: 18,
  },

  titleInput: {
    borderWidth: 1,
    borderRadius: 24,
    paddingHorizontal: 18,
    paddingVertical: 18,
    fontSize: 20,
    fontWeight: "700",
  },

  contentInput: {
    borderWidth: 1,
    borderRadius: 24,
    paddingHorizontal: 18,
    paddingTop: 20,
    fontSize: 16,
    lineHeight: 28,
  },
});
