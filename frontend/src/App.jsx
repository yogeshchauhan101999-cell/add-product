import React, { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const api = "http://localhost:8080/products";

const App = () => {
  const model = {
    title: "",
    price: "",
    discount: "",
    category: "",
    image: "",
    description: "",
  };

  const [product, setProduct] = useState(model);
  const [items, setItems] = useState([]);
  const [updateCount, setUpdateCount] = useState(0);
  const [editId, setEditId] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProduct((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const createProduct = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(api, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(product),
      });

      if (!res.ok) {
        throw new Error("Product not added");
      }

      await res.json();

      setProduct(model);
      setUpdateCount((prev) => prev + 1);

      toast.success("Product added successfully!");
    } catch (error) {
      console.log(error);
      toast.error("Failed to add product");
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await fetch(api);

      if (!res.ok) {
        throw new Error("Failed to fetch products");
      }

      const data = await res.json();

      setItems(data);
    } catch (error) {
      console.log(error);
      toast.error("Failed to load products");
    }
  };

  const deleteProduct = async (id) => {
    try {
      const deleteApiUrl = `${api}/${id}`;

      const res = await fetch(deleteApiUrl, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Delete failed");
      }

      setUpdateCount((prev) => prev + 1);

      toast.success("Product deleted successfully!");
    } catch (error) {
      console.log(error);
      toast.error("Failed to delete product");
    }
  };

  const editProduct = (item) => {
    setEditId(item.id);

    setProduct({
      title: item.title || "",
      price: item.price || "",
      discount: item.discount || "",
      category: item.category || "",
      image: item.image || "",
      description: item.description || "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const saveProduct = async (e) => {
    e.preventDefault();

    try {
      const updateApiUrl = `${api}/${editId}`;

      const res = await fetch(updateApiUrl, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(product),
      });

      if (!res.ok) {
        throw new Error("Update failed");
      }

      await res.json();

      setProduct(model);
      setEditId(null);
      setUpdateCount((prev) => prev + 1);

      toast.success("Product updated successfully!");
    } catch (error) {
      console.log(error);
      toast.error("Failed to update product");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [updateCount]);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* ================= HEADER ================= */}
      <nav className="sticky top-0 z-50 bg-linear-to-r from-indigo-600 via-violet-600 to-purple-600 px-5 py-4 text-white shadow-lg sm:px-8 lg:px-16">
        <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-2 sm:flex-row">
          <h1 className="text-xl font-bold">Shopping</h1>

          <p className="text-sm text-indigo-100 sm:text-base">
            E-Commerce Website
          </p>
        </div>
      </nav>

      <div className="mx-auto my-6 w-[95%] max-w-[1600px] sm:my-8 lg:w-[92%]">
        <div className="flex flex-col gap-6 rounded-2xl bg-white p-4 sm:p-6 lg:flex-row lg:p-8">
          <div className="h-fit w-full shrink-0 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6 lg:sticky lg:top-24 lg:w-80 xl:w-96">
            <h1 className="mb-5 bg-linear-to-r from-indigo-600 via-violet-600 to-purple-600 bg-clip-text text-xl font-bold text-transparent">
              {editId ? "Edit Product" : "Add Product"}
            </h1>

            <form
              className="space-y-4"
              onSubmit={editId ? saveProduct : createProduct}
            >
              <input
                required
                type="text"
                placeholder="Title"
                name="title"
                value={product.title}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 p-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
              />

              <input
                required
                type="number"
                placeholder="Price"
                name="price"
                value={product.price}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 p-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
              />

              <input
                required
                type="number"
                placeholder="Discount %"
                name="discount"
                value={product.discount}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 p-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
              />

              <input
                required
                type="text"
                placeholder="Category"
                name="category"
                value={product.category}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 p-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
              />

              <input
                required
                type="text"
                placeholder="Image URL"
                name="image"
                value={product.image}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 p-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
              />

              <textarea
                required
                rows="4"
                placeholder="Description"
                name="description"
                value={product.description}
                onChange={handleChange}
                className="w-full resize-none rounded-lg border border-gray-300 p-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
              />

              <button
                type="submit"
                className={
                  editId
                    ? "w-full rounded-lg bg-linear-to-r from-rose-500 to-pink-600 py-3 font-semibold text-white shadow-md transition-all duration-300 hover:from-rose-600 hover:to-pink-700 hover:shadow-lg active:scale-95"
                    : "w-full rounded-lg bg-linear-to-r from-indigo-600 via-violet-600 to-purple-600 py-3 font-semibold text-white shadow-md transition-all duration-300 hover:from-indigo-700 hover:via-violet-700 hover:to-purple-700 hover:shadow-lg active:scale-95"
                }
              >
                {editId ? "Save Changes" : "Add Product"}
              </button>

              {editId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditId(null);
                    setProduct(model);
                  }}
                  className="w-full rounded-lg bg-gray-200 py-3 font-semibold text-gray-700 transition hover:bg-gray-300 active:scale-95"
                >
                  Cancel
                </button>
              )}
            </form>
          </div>

          <div className="min-w-0 flex-1 rounded-2xl border border-gray-200 bg-gray-50 p-3 sm:p-5">
            {items.length === 0 ? (
              <div className="flex min-h-60 items-center justify-center">
                <p className="text-lg text-gray-500">No products available</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                {items.map((item) => {
                  const price = Number(item.price) || 0;
                  const discount = Number(item.discount) || 0;

                  const finalPrice = price - (price * discount) / 100;

                  return (
                    <div
                      key={item.id}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                      <div className="h-56 overflow-hidden bg-white p-3 sm:h-60 lg:h-64 flex justify-center">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w- object-cover rounded-2xl transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      <div className="flex flex-1 flex-col p-4">
                        <div className="flex items-start justify-between gap-2">
                          <h2 className="truncate text-lg font-semibold capitalize text-gray-800">
                            {item.title}
                          </h2>

                          {item.category && (
                            <span className="shrink-0 rounded-full bg-indigo-50 px-2 py-1 text-xs font-medium text-indigo-600">
                              {item.category}
                            </span>
                          )}
                        </div>

                        <p className="mt-2 line-clamp-2 min-h-10 text-sm text-gray-500">
                          {item.description}
                        </p>

                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          <h3 className="text-xl font-bold text-gray-900">
                            ₹{finalPrice.toFixed(2)}
                          </h3>

                          <del className="text-sm text-gray-400">₹{price}</del>

                          <span className="rounded-full bg-green-50 px-2 py-1 text-xs font-semibold text-green-600">
                            {discount}% OFF
                          </span>
                        </div>

                        <div className="mt-auto space-y-2 pt-4">
                          <button
                            onClick={() => toast.info("Buy Now clicked")}
                            className="w-full rounded-xl bg-linear-to-r from-emerald-500 to-green-600 py-2.5 font-semibold text-white shadow-sm transition-all duration-300 hover:from-emerald-600 hover:to-green-700 hover:shadow-md active:scale-95"
                          >
                            Buy Now
                          </button>

                          <div className="grid grid-cols-2 gap-2">
                            <button
                              onClick={() => editProduct(item)}
                              className="rounded-xl bg-linear-to-r from-amber-400 to-orange-500 py-2.5 font-semibold text-white shadow-sm transition-all duration-300 hover:from-amber-500 hover:to-orange-600 active:scale-95"
                            >
                              Edit
                            </button>

                            <button
                              onClick={() => deleteProduct(item.id)}
                              className="rounded-xl bg-linear-to-r from-rose-500 to-red-600 py-2.5 font-semibold text-white shadow-sm transition-all duration-300 hover:from-rose-600 hover:to-red-700 active:scale-95"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      <ToastContainer position="top-right" />
    </div>
  );
};

export default App;
