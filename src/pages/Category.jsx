import { Link, useParams, useSearchParams } from "react-router-dom";
import CategoryHero from "@/components/category/CategoryHero";
import {
  BestOutfitSection,
  DressStyleSection,
  FeaturedCollections,
  LatestCollection,
  NewThisWeek,
  PaydaySaleSection,
  VideoSection,
} from "@/components/category/CategorySections";
import { formatCategoryName, getActiveSubcategory } from "@/data/categoryPage";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Category() {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const categoryName = formatCategoryName(slug || "Westernwear");
  const subcategory = getActiveSubcategory(searchParams);

  useScrollReveal();

  return (
    <>
      <div className="category-breadcrumb py-3 bg-light">
        <div className="container">
          <nav aria-label="breadcrumb">
            <ol
              className="breadcrumb mb-0"
              style={{ fontFamily: "var(--ff-primary)", fontSize: "0.9rem" }}
            >
              <li className="breadcrumb-item">
                <Link to="/" className="text-muted">
                  Home
                </Link>
              </li>
              <li className="breadcrumb-item">
                <Link to={`/category/${slug || "Westernwear"}`} className="text-muted">
                  {categoryName}
                </Link>
              </li>
              <li className="breadcrumb-item active text-purple fw-semibold" aria-current="page">
                {subcategory}
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <CategoryHero />
      <LatestCollection />
      <DressStyleSection />
      <NewThisWeek />
      <BestOutfitSection />
      <PaydaySaleSection />
      <VideoSection />
      <FeaturedCollections />
    </>
  );
}
