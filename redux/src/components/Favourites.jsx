import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { removeFavorite } from "../redux/favoritesSlice";
import { Container, ListGroup, Button } from "react-bootstrap";

const Favorites = () => {
  const companies = useSelector((state) => state.favorites.companies);
  const dispatch = useDispatch();

  return (
    <Container className="mt-4">
      <h2>Your Favorite Companies</h2>

      {companies.length === 0 && <p>No favorites added yet.</p>}

      <ListGroup className="mt-3">
        {companies.map((company) => (
          <ListGroup.Item
            key={company}
            className="d-flex justify-content-between align-items-center"
          >
            <Link to={`/${company}`}>{company}</Link>

            <Button
              variant="danger"
              size="sm"
              onClick={() => dispatch(removeFavorite(company))}
            >
              Remove
            </Button>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </Container>
  );
};

export default Favorites;
