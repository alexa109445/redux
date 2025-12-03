import { Row, Col, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addFavorite } from '../redux/favoritesSlice'

const Job = ({ data }) => {
  const dispatch = useDispatch()

  return (
    <Row
      className="mx-0 mt-3 p-3"
      style={{ border: '1px solid #00000033', borderRadius: 4 }}
    >
      <Col xs={3}>
        <Link to={`/${data.company_name}`}>{data.company_name}</Link>
      </Col>

      <Col xs={7}>
        <a href={data.url} target="_blank" rel="noreferrer">
          {data.title}
        </a>
      </Col>

      <Col xs={2} className="text-end">
        <Button
          variant="warning"
          size="sm"
          onClick={() => dispatch(addFavorite(data.company_name))}
        >
          ⭐
        </Button>
      </Col>
    </Row>
  )
}

export default Job
