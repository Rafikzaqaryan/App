import ProductCard from "./components/ProductCard";
import ProfileCard from "./components/ProfileCard";
import { products, profiles } from "./Db";

export default function App() {
  return (
    <>
      <div className="flex">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="flex">
        {profiles.map((profile) => (
          <ProfileCard key={profile.id} profile={profile} />
        ))}
      </div>
    </>
  );
}
