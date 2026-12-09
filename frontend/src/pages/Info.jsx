import { Link, useParams } from "react-router-dom";
import { infoPages } from "../features/home/info";
import NotFound from "./NotFound";

export default function Info() {
  const { topic } = useParams();
  if (!Object.hasOwn(infoPages, topic)) return <NotFound />;
  const page = infoPages[topic];

  return (
    <div className="container page info">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>{page.title}</span>
      </nav>
      <h1 className="page-title">{page.title}</h1>
      <p className="info__intro">{page.intro}</p>
      <ul className="info__points">
        {page.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <Link to="/shop/all" className="btn btn--brand btn--sm">
        Continue shopping
      </Link>
    </div>
  );
}
