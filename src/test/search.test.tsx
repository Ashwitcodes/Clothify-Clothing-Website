import { render, screen } from "@testing-library/react";
import { fireEvent } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import Shop from "@/pages/Shop";
import Navbar from "@/components/Navbar";

describe("Shop search functionality", () => {
  it("filters products based on the q query parameter", () => {
    // use a query that we know exists in the products list
    render(
      <MemoryRouter initialEntries={["/shop?q=scarlet"]}>
        <Routes>
          <Route path="/shop" element={<Shop />} />
        </Routes>
      </MemoryRouter>
    );

    // Shop shows number of products in a paragraph
    const countText = screen.getByText(/products/i);
    // Should only show 1 product when searching "scarlet"
    expect(countText).toHaveTextContent("1 product");

    // product name should be visible
    expect(screen.getByText(/Scarlet V-Neck Cocktail Dress/i)).toBeInTheDocument();
  });

  it("renders search bar in navbar and navigates when searching", async () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <Routes>
          <Route
            path="/*"
            element={
              <>
                <Navbar />
                <Routes>
                  <Route path="/shop" element={<Shop />} />
                </Routes>
              </>
            }
          />
        </Routes>
      </MemoryRouter>
    );

    // search input should be present in the navbar
    const input = screen.getByRole("searchbox");
    expect(input).toBeInTheDocument();

    // type term and submit form
    fireEvent.change(input, { target: { value: "scarlet" } });
    fireEvent.submit(input.closest('form') as HTMLFormElement);

    // after submission, shop page should display filtered results
    expect(await screen.findByText(/Scarlet V-Neck Cocktail Dress/i)).toBeInTheDocument();
    expect(screen.getByText(/1 product/)).toBeInTheDocument();
  });
});