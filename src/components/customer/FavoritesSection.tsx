import { SectionCard } from "@/components/customer/SectionCard";
import { ProductRankList } from "@/components/orders/ProductRankList";
import { icons } from "@/constants/icons";
import { Order } from "@/types/order";
import { getFavoriteProducts } from "@/utils/orders";
import { StyleProp, ViewStyle } from "react-native";

export function FavoritesSection({ orders, style }: { orders: Order[]; style?: StyleProp<ViewStyle> }) {
  return (
    <SectionCard icon={icons.favorite} style={style} title="Favorite Products">
      <ProductRankList emptyMessage="Favorites show up after the first order." products={getFavoriteProducts(orders)} />
    </SectionCard>
  );
}
