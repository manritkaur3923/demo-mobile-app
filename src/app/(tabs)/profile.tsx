// import { activities, profileData } from "@/constants/data";
// import { Colors } from "@/constants/theme";
// import {
//   FlatList,
//   Image,
//   ScrollView,
//   SectionList,
//   StyleSheet,
//   Text,
//   View,
// } from "react-native";

// const theme = Colors.light;
// const Profile = () => {
//   return (
//     <ScrollView>
//       <View>
//         <Image
//           source={{
//             uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwHd8kiwr5-Kw-uqFZS8tgugnQITqm5efreZbQU77t2rwOzRujxIO3Aw4&s=10",
//           }}
//           style={styles.image}
//           resizeMode="cover"
//         />
//       </View>
//       <View style={styles.listView}>
//         <FlatList
//           data={Object.entries(profileData[0])}
//           keyExtractor={([key]) => key}
//           renderItem={({ item }) => (
//             <View style={styles.entry}>
//               <Text style={styles.heading}>{String(item[0])}</Text>
//               <Text style={styles.desc}>{String(item[1])}</Text>
//             </View>
//           )}
//         />
//       </View>
//       <View style={styles.listView}>
//         <SectionList
//           sections={activities}
//           keyExtractor={(item, index) => item + index}
//           renderSectionHeader={({ section }) => (
//             <Text style={styles.heading}>{section.title}</Text>
//           )}
//           renderItem={({ item }) => <Text style={styles.desc}>{item}</Text>}
//         />
//       </View>
//     </ScrollView>
//   );
// };

// export default Profile;

import { activities, profileData } from "@/constants/data";
import { Colors } from "@/constants/theme";
import { Image, SectionList, StyleSheet, Text, View } from "react-native";

const theme = Colors.light;

const Profile = () => {
  return (
    <SectionList
      sections={activities}
      keyExtractor={(item, index) => item + index}
      ListHeaderComponent={
        <>
          {/* Profile Image */}
          <View>
            <Image
              source={{
                uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwHd8kiwr5-Kw-uqFZS8tgugnQITqm5efreZbQU77t2rwOzRujxIO3Aw4&s=10",
              }}
              style={styles.image}
              resizeMode="cover"
            />
          </View>

          {/* Personal Information */}
          <View style={styles.listView}>
            {Object.entries(profileData[0]).map(([key, value]) => (
              <View key={key} style={styles.entry}>
                <Text style={styles.heading}>{key}</Text>
                <Text style={styles.desc}>{String(value)}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.heading}>Recent Activities</Text>
        </>
      }
      renderSectionHeader={({ section }) => (
        <Text style={styles.heading}>{section.title}</Text>
      )}
      renderItem={({ item }) => <Text style={styles.desc}>• {item}</Text>}
    />
  );
};

export default Profile;

const styles = StyleSheet.create({
  heading: {
    fontSize: 18,
    fontWeight: "semibold",
    color: theme.foreground,
  },
  desc: {
    fontSize: 15,
    color: theme.foregroundMuted,
  },
  image: {
    height: 130,
    width: 130,
    borderRadius: 65,
    borderWidth: 1,
    borderColor: theme.border,
    position: "relative",
    left: 80,
    top: 0,
  },
  listView: {
    paddingVertical: 20,
  },
  entry: {
    flexDirection: "row",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "baseline",
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: theme.backgroundMuted,
  },
});
