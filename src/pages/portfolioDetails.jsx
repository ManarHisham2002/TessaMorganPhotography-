import { useParams } from "react-router-dom";
import { TessaData } from "../data/tessaData";
import NotFound from "./notFound";
import MasterImg from "../components/common/masterImg";
import Gallary from "../components/portfolio/gallary";
import RelatedWorks from "../components/portfolio/relatedWorks";


const PortfolioDetails = () => {
  const { id } = useParams();
  const photoShoot = TessaData.works.find((p) => p.id === Number(id));
  if (!photoShoot) {
    return <NotFound />;
  }
  return (
    <>
      <MasterImg />
      <Gallary photoShoot={photoShoot} />
      <RelatedWorks />
    </>
  );
};
export default PortfolioDetails;
