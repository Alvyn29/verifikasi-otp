import { ScrollView, View, StyleSheet, Text, ImageBackground, Image } from "react-native";
import { colors } from "../../assets/theme";
import { Heart, ShoppingBag } from "lucide-react-native";

export default function ListParfume({ styles }) {
  return (
    <ScrollView>

      <View style={styles.listParfume}>

        {/* ===================== */}
        {/* FEATURED PARFUME (HORIZONTAL) */}
        {/* ===================== */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          
          {/* CARD 1 */}
          <View style={{ ...itemHorizontal.cardItem, marginLeft: 24 }}>
            <ImageBackground
              style={itemHorizontal.cardImage}
              imageStyle={{ borderRadius: 15 }}
              source={{ uri: "https://images.unsplash.com/photo-1595425964078-2b9bb9b1b6c2" }}
            >
              <View style={itemHorizontal.cardContent}>
                <Text style={itemHorizontal.cardTitle}>Luneva Rose</Text>
                <Heart color={colors.white()} size={20} />
              </View>
            </ImageBackground>
          </View>

          {/* CARD 2 */}
          <View style={itemHorizontal.cardItem}>
            <ImageBackground
              style={itemHorizontal.cardImage}
              imageStyle={{ borderRadius: 15 }}
              source={{ uri: "https://images.unsplash.com/photo-1615634262417-dc9e2d9c3f78" }}
            >
              <View style={itemHorizontal.cardContent}>
                <Text style={itemHorizontal.cardTitle}>Midnight Oud</Text>
                <Heart color={colors.white()} size={20} />
              </View>
            </ImageBackground>
          </View>

        </ScrollView>

        {/* ===================== */}
        {/* LIST PARFUME (VERTICAL) */}
        {/* ===================== */}
        <View style={itemVertical.listCard}>

          {/* ITEM 1 */}
          <View style={itemVertical.cardItem}>
            <Image
              style={itemVertical.cardImage}
              source={{ uri: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad" }}
            />

            <View style={itemVertical.cardContent}>
              <Text style={itemVertical.cardTitle}>Luneva Vanilla</Text>
              <Text style={itemVertical.cardPrice}>Rp 299.000</Text>

              <View style={itemVertical.cardInfo}>
                <ShoppingBag size={14} color={colors.blue()} />
                <Text style={itemVertical.cardText}>Buy Now</Text>
              </View>
            </View>
          </View>

          {/* ITEM 2 */}
          <View style={itemVertical.cardItem}>
            <Image
              style={itemVertical.cardImage}
              source={{ uri: "https://images.unsplash.com/photo-1596464716127-f2a82984de30" }}
            />

            <View style={itemVertical.cardContent}>
              <Text style={itemVertical.cardTitle}>Ocean Breeze</Text>
              <Text style={itemVertical.cardPrice}>Rp 349.000</Text>

              <View style={itemVertical.cardInfo}>
                <ShoppingBag size={14} color={colors.blue()} />
                <Text style={itemVertical.cardText}>Buy Now</Text>
              </View>
            </View>
          </View>

        </View>
      </View>
    </ScrollView>
  );
}

/* ===================== */
/* STYLE VERTICAL */
/* ===================== */
const itemVertical = StyleSheet.create({
  listCard: {
    paddingHorizontal: 24,
    gap: 15,
  },
  cardItem: {
    backgroundColor: colors.blue(0.03),
    flexDirection: "row",
    borderRadius: 10,
  },
  cardTitle: {
    fontSize: 14,
    fontFamily: "Pjs-Bold",
  },
  cardPrice: {
    fontSize: 12,
    color: colors.blue(),
  },
  cardText: {
    fontSize: 10,
  },
  cardImage: {
    width: 90,
    height: 90,
    borderRadius: 10,
  },
  cardContent: {
    padding: 10,
    justifyContent: "space-between",
  },
  cardInfo: {
    flexDirection: "row",
    gap: 5,
    alignItems: "center",
  },
});

/* ===================== */
/* STYLE HORIZONTAL */
/* ===================== */
const itemHorizontal = StyleSheet.create({
  cardItem: {
    width: 250,
    marginRight: 15,
  },
  cardImage: {
    height: 180,
  },
  cardContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
  },
  cardTitle: {
    color: colors.white(),
    fontFamily: "Pjs-Bold",
  },
});