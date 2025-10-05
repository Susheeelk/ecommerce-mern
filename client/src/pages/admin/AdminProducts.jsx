import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import {
    fetchProducts,
    createProduct,
    editProduct,
    removeProduct,
} from "../../feature/productSlice";
import { fetchCategories } from "../../feature/categorySlice";

const AdminProducts = () => {
    const dispatch = useDispatch();
    const { products } = useSelector((state) => state.product || { products: [] });
    const { categories } = useSelector((state) => state.category || { categories: [] });

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        brand: "",
        price: "",
        discount: "",
        category: "",
        stock: "",
        tags: "",
        images: [],
        previews: [],
    });

    const [showAddModal, setShowAddModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [editData, setEditData] = useState(null);

    useEffect(() => {
        dispatch(fetchCategories());
        dispatch(fetchProducts());
    }, [dispatch]);

    // Input change handler
    const handleChange = (e, isEdit = false) => {
        const { name, value } = e.target;
        if (isEdit) {
            setEditData((prev) => ({ ...prev, [name]: value }));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
    };

    // Image change handler
    const handleImageChange = (e, isEdit = false) => {
        const files = Array.from(e.target.files);
        const previews = files.map((file) => URL.createObjectURL(file));
        if (isEdit) {
            setEditData((prev) => ({ ...prev, images: files, previews }));
        } else {
            setFormData((prev) => ({ ...prev, images: files, previews }));
        }
    };

    // Add Product
    const handleAdd = async () => {
        if (!formData.name || !formData.price || !formData.category) {
            return alert("Please fill Name, Price, and Category");
        }

        const fd = new FormData();
        fd.append("name", formData.name.trim());
        fd.append("description", formData.description?.trim() || "");
        fd.append("brand", formData.brand?.trim() || "");
        fd.append("price", formData.price);
        fd.append("discount", formData.discount || 0);
        fd.append("category", formData.category);
        fd.append("stock", formData.stock || 0);


        if (formData.tags) {
            formData.tags.split(",").forEach(tag => fd.append("tags", tag.trim()));
        }

        if (formData.images && formData.images.length > 0) {
            formData.images.forEach(img => fd.append("image", img));
        }

        await dispatch(createProduct(fd));

        setFormData({
            name: "", description: "", brand: "", price: "", discount: "",
            category: "", stock: "", tags: "", images: [], previews: []
        });
        setShowAddModal(false);
    };

    // Edit Product
    const handleEdit = (prod) => {
        setEditData({
            ...prod,
            category: prod.category?._id || prod.category,
            tags: Array.isArray(prod.tags) ? prod.tags.join(", ") : "",
            previews: prod.images || [],
            images: [],
        });
        setShowEditModal(true);
    };

    const handleEditSave = async () => {
        if (!editData || !editData._id) return;

        const fd = new FormData();
        fd.append("name", editData.name.trim());
        fd.append("description", editData.description?.trim() || "");
        fd.append("brand", editData.brand?.trim() || "");
        fd.append("price", editData.price);
        fd.append("discount", editData.discount || 0);
        fd.append("category", editData.category);
        fd.append("stock", editData.stock || 0);


        if (editData.tags) {
            editData.tags.split(",").forEach(tag => fd.append("tags", tag.trim()));
        }

        if (editData.images && editData.images.length > 0) {
            editData.images.forEach(img => fd.append("image", img));
        }

        await dispatch(editProduct(editData._id, fd));
        setShowEditModal(false);
        setEditData(null);
    };

    const handleDelete = (id) => {
        if (!window.confirm("Delete this product?")) return;
        dispatch(removeProduct(id));
    };

    return (
        <div className="p-4 space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-semibold text-gray-800">Products</h1>
                <button
                    onClick={() => setShowAddModal(true)}
                    className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
                >
                    + Add Product
                </button>
            </div>

            <div className="overflow-x-auto bg-white rounded-xl shadow">
                <table className="min-w-full text-sm text-left">
                    <thead className="bg-gray-100 text-gray-700">
                        <tr>
                            <th className="py-3 px-4">#</th>
                            <th className="py-3 px-4">Image</th>
                            <th className="py-3 px-4">Name</th>
                            <th className="py-3 px-4">Brand</th>
                            <th className="py-3 px-4">Price</th>
                            <th className="py-3 px-4">Discount</th>
                            <th className="py-3 px-4">Category</th>
                            <th className="py-3 px-4">Stock</th>
                            <th className="py-3 px-4">Tags</th>
                            <th className="py-3 px-4 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Array.isArray(products) && products.length > 0 ? (
                            products.map((prod, i) => (
                                <tr key={prod._id || i} className="border-b">
                                    <td className="py-3 px-4">{i + 1}</td>
                                    <td className="py-3 px-4">
                                        {prod.images?.[0] && (
                                            <img src={prod.images[0]} alt={prod.name} className="h-12 w-12 object-cover rounded border" />
                                        )}
                                    </td>
                                    <td className="py-3 px-4">{prod.name}</td>
                                    <td className="py-3 px-4">{prod.brand}</td>
                                    <td className="py-3 px-4">₹{prod.price}</td>
                                    <td className="py-3 px-4">{prod.discount}%</td>
                                    <td className="py-3 px-4">{prod.category?.name || ""}</td>
                                    <td className="py-3 px-4">{prod.stock}</td>
                                    <td className="py-3 px-4">{Array.isArray(prod.tags) ? prod.tags.join(", ") : ""}</td>
                                    <td className="py-3 px-4 text-center">
                                        <div className="flex justify-center gap-3">
                                            <button onClick={() => handleEdit(prod)} className="text-blue-600 hover:text-blue-800">
                                                <FiEdit />
                                            </button>
                                            <button onClick={() => handleDelete(prod._id)} className="text-red-600 hover:text-red-800">
                                                <FiTrash2 />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="10" className="p-6 text-center text-gray-500">No products yet.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Add / Edit Modals */}
            {showAddModal && <Modal title="Add Product" data={formData} categories={categories} onChange={handleChange} onImageChange={handleImageChange} onClose={() => setShowAddModal(false)} onSave={handleAdd} />}
            {showEditModal && editData && <Modal title="Edit Product" data={editData} categories={categories} onChange={(e) => handleChange(e, true)} onImageChange={(e) => handleImageChange(e, true)} onClose={() => { setShowEditModal(false); setEditData(null); }} onSave={handleEditSave} />}
        </div>
    );
};

// Modal Component
const Modal = ({ title, data, categories = [], onChange, onImageChange, onClose, onSave }) => {
    const safeData = data || {};
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
            <div className="bg-white p-6 rounded-lg w-full max-w-2xl shadow-xl space-y-4">
                <h2 className="text-xl font-semibold">{title}</h2>
                <div className="grid grid-cols-2 gap-4">
                    <input name="name" placeholder="Product Name" value={safeData.name || ""} onChange={onChange} className="border rounded px-3 py-2" />
                    <input name="brand" placeholder="Brand" value={safeData.brand || ""} onChange={onChange} className="border rounded px-3 py-2" />
                    <input type="number" name="price" placeholder="Price" value={safeData.price || ""} onChange={onChange} className="border rounded px-3 py-2" />
                    <input type="number" name="discount" placeholder="Discount %" value={safeData.discount || ""} onChange={onChange} className="border rounded px-3 py-2" />
                    <input type="number" name="stock" placeholder="Stock" value={safeData.stock || ""} onChange={onChange} className="border rounded px-3 py-2" />
                    <select name="category" className="border px-3 py-2 rounded" value={safeData.category || ""} onChange={onChange}>
                        <option value="">-- Select Category --</option>
                        {Array.isArray(categories) && categories.map((cat) => <option key={cat._id} value={cat._id}>{cat.name}</option>)}
                    </select>
                    <textarea name="description" placeholder="Description" value={safeData.description || ""} onChange={onChange} className="col-span-2 border rounded px-3 py-2" />
                    <input name="tags" placeholder="Tags (comma separated)" value={safeData.tags || ""} onChange={onChange} className="col-span-2 border rounded px-3 py-2" />
                    <input type="file" accept="image/*" multiple onChange={onImageChange} className="col-span-2" />
                </div>
                <div className="flex items-center gap-4">
                    {safeData.previews && safeData.previews.map((src, i) => (
                        <img key={i} src={src} alt="Preview" className="h-20 w-20 object-cover rounded border" />
                    ))}
                </div>
                <div className="flex justify-end gap-3 pt-2">
                    <button onClick={onClose} className="px-4 py-2 rounded border hover:bg-gray-100">Cancel</button>
                    <button onClick={onSave} className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600">Save</button>
                </div>
            </div>
        </div>
    );
};

export default AdminProducts;