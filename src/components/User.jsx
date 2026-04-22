import React, { useContext, useState } from "react";
import { Card } from "react-bootstrap";
import { OrbitProgress } from "react-loading-indicators";
import { ProductsContext } from "../Context/ProductsContext";

function User() {
  const {
    filteredProducts,
    categories,
    loading,
    error,
    selectedCategory,
    setSelectedCategory,
  } = useContext(ProductsContext);
  const [expandedIds, setExpandedIds] = useState([]);

  const handleToggleDescription = (id) => {
    setExpandedIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  const descriptionForProduct = (product) => {
    const isExpanded = expandedIds.includes(product.id);
    const text = product.description || "No description";
    const trimmed = text.length > 120 ? text.slice(0, 120) + "..." : text;
    return isExpanded ? text : trimmed;
  };

  const productCards = filteredProducts?.map((product) => (
    <div className="col-lg-4 col-md-6 mb-4" key={product.id}>
      <Card className="h-100 shadow-sm border-light">
        <div className="text-center p-3 bg-white" style={{ minHeight: 220 }}>
          <Card.Img
            variant="top"
            src={product.image}
            alt={product.title}
            style={{ maxHeight: 180, width: "auto", objectFit: "contain" }}
          />
        </div>
        <Card.Body>
          <Card.Title className="fs-6 fw-semibold">{product.title}</Card.Title>
          <Card.Subtitle className="mb-2 text-muted text-capitalize">
            {product.category}
          </Card.Subtitle>
          <Card.Text style={{ minHeight: 90 }}>
            {descriptionForProduct(product)}
          </Card.Text>
          <button
            className="btn btn-link p-0"
            type="button"
            onClick={() => handleToggleDescription(product.id)}
          >
            {expandedIds.includes(product.id) ? "Show Less" : "Show More"}
          </button>
        </Card.Body>
        <Card.Footer className="d-flex justify-content-between align-items-center bg-white border-0">
          <span className="text-primary fw-bold">${product.price}</span>
          <span className="badge bg-secondary text-white text-capitalize">
            {product.rating?.rate ?? "-"}
          </span>
        </Card.Footer>
      </Card>
    </div>
  ));

  return (
    <div className="container py-4">
      {loading && (
        <div
          className="d-flex justify-content-center align-items-center"
          style={{ minHeight: "70vh" }}
        >
          <OrbitProgress color="#ff0000" size="medium" text="" textColor="" />
        </div>
      )}

      {error && (
        <div
          className="alert alert-danger text-center"
          style={{ minHeight: "70vh" }}
        >
          Error: {error}
        </div>
      )}

      {!loading && !error && (
        <div className="row gx-4">
          <div className="col-lg-3 mb-4">
            <div className="p-3 rounded-4 shadow-sm bg-light">
              <h5 className="mb-3">Categories</h5>
              {categories?.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`btn w-100 text-start mb-2 ${
                    selectedCategory === category
                      ? "btn-primary text-white"
                      : "btn-outline-secondary"
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category === "all" ? "All" : category}
                </button>
              ))}
            </div>
          </div>

          <div className="col-lg-9">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                <h4 className="mb-1">Products</h4>
                <p className="text-muted mb-0">
                  {selectedCategory === "all"
                    ? `Showing all products (${filteredProducts?.length ?? 0})`
                    : `Showing ${selectedCategory} (${filteredProducts?.length ?? 0})`}
                </p>
              </div>
            </div>

            <div className="row">{productCards}</div>
          </div>
        </div>
      )}
    </div>
  );
}

export default User;
