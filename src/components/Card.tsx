import { ReactNode } from "react"
import { StyleSheet, Text, View } from "react-native"

type propsCard = {
    title?: string
    body?: string
    children?: ReactNode
    leftComponent?: ReactNode
    rightComponent?: ReactNode
    borderColor?: string
}

export default function Card({
    title,
    body,
    children,
    leftComponent,
    rightComponent,
    borderColor = "#bdbdbd",
}: propsCard){
    return (
        <View style={[styles.container, {borderColor}]}>
            <View style={styles.content}>
                {leftComponent}
                <View style={styles.textContent}>
                    {title && <Text style={styles.title}>{title}</Text>}
                    {body && <Text style={styles.body}>{body}</Text>}
                    {children}
                </View>
                {rightComponent}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E2E2E2",

    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 2,
  },

  content: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },

  textContent: {
    flex: 1,
  },

  title: {
    fontSize: 19,
    fontWeight: "700",
    color: "#1A1A1A",
    marginBottom: 4,
  },

  body: {
    fontSize: 16,
    color: "#5A5A5A",
    lineHeight: 22,
  },
});
