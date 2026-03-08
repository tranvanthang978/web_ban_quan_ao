import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Loader2, ShoppingCart } from 'lucide-react';
import { toast } from 'react-toastify';
import productApi from '../../api/productApi';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await productApi.getActive();
        if (response.success) {
          setProducts(response.data || []);
        }
      } catch (err) {
        setError('Không thể tải danh sách sản phẩm');
        console.error('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN').format(price) + ' đ';
  };

  const handleAddToCart = async (product) => {
    try {
      const productDetail = await productApi.getById(product.sanPhamId);
      if (productDetail.success && productDetail.data) {
        const variants = productDetail.data.sanPhamChiTiets || [];
        
        if (variants.length === 0) {
          toast.warning('Vui lòng vào trang chi tiết sản phẩm để thêm vào giỏ hàng!');
          return;
        }
        
        const availableVariant = variants.find(v => v.soLuongTon > 0);
        if (!availableVariant) {
          toast.error('Sản phẩm đã hết hàng!');
          return;
        }
        
        const success = await addToCart(availableVariant.sanPhamChiTietId, 1);
        if (success) {
          toast.success(`Đã thêm ${product.tenSanPham} vào giỏ hàng!`);
        }
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
      toast.error('Không thể thêm vào giỏ hàng. Vui lòng thử lại!');
    }
  };

  const getProductImage = (product) => {
    if (product.hinhAnh && product.hinhAnh.startsWith('http')) {
      return product.hinhAnh;
    }
    return `/images/products/${product.sanPhamId}.jpg`;
  };

  const categories = [
    {
      id: 1,
      title: "Thời Trang Nam",
      image: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?q=80&w=1976&auto=format&fit=crop",
      link: "/shop?categories=Quần nam,Áo nam" 
    },
    {
      id: 2,
      title: "Thời Trang Nữ",
      image: "https://images.unsplash.com/photo-1525845859779-54d477ff291f?q=80&w=1974&auto=format&fit=crop",
      link: "/shop?categories=Quần nữ,Áo nữ"
    },
    {
      id: 3,
      title: "Phụ Kiện",
      image: "https://images.unsplash.com/photo-1511556820780-d912e42b4980?q=80&w=1974&auto=format&fit=crop",
      link: "/shop?categories=Phụ kiện"
    }
  ];

  return (
    <div>
      <section className="relative h-[600px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop"
            alt="Banner"
            className="w-full h-full object-cover brightness-75"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Khẳng định <br /> Chất riêng của bạn
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-lg text-gray-200">
            Khám phá những xu hướng mới nhất mùa này.
          </p>
          <div className="flex gap-4">
            <Link to="/shop" className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-md font-bold transition inline-flex items-center gap-2">
              Mua Ngay <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-16">
        <div className="w-[90%] mx-auto px-4"> 
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <Link 
                to={cat.link} 
                key={cat.id} 
                className="group relative h-[300px] md:h-[400px] overflow-hidden rounded-xl shadow-md cursor-pointer"
              >
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors duration-300"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                  <h3 className="text-3xl font-bold mb-2 tracking-wide uppercase">{cat.title}</h3>
                  <span className="opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 bg-white text-black px-6 py-2 rounded-full font-medium text-sm">
                    Xem Ngay
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 bg-gray-50">
        <div className="w-[90%] mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <h2 className="text-3xl font-bold">Xu Hướng Hiện Nay</h2>
            <Link to="/shop" className="text-red-600 font-bold hover:underline">Xem tất cả &rarr;</Link>
          </div>

          {loading && (
            <div className="flex justify-center py-20"><Loader2 className="animate-spin text-red-600" /></div>
          )}

          {!loading && !error && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
              {products.slice(0, 8).map((product) => (
                <div key={product.sanPhamId} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition overflow-hidden group">
                  <Link to={`/product/${product.sanPhamId}`} className="block relative h-80 overflow-hidden bg-gray-100">
                    <img
                      src={getProductImage(product)}
                      alt={product.tenSanPham}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = '/images/no-image.png'; 
                      }}
                    />
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        toggleWishlist(product.sanPhamId);
                      }}
                      className={`absolute top-3 right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md transition z-10 ${
                        isInWishlist(product.sanPhamId) ? 'text-red-600 bg-red-50' : 'text-gray-400 hover:text-red-600 hover:bg-red-50'
                      }`}
                    >
                      <Heart size={20} fill={isInWishlist(product.sanPhamId) ? 'currentColor' : 'none'} />
                    </button>
                  </Link>
                  
                  <div className="p-4">
                    <Link to={`/product/${product.sanPhamId}`}>
                      <h3 className="font-bold text-gray-800 text-lg mb-1 hover:text-red-600 transition line-clamp-1">
                        {product.tenSanPham}
                      </h3>
                    </Link>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-red-600 font-bold text-xl">{formatPrice(product.gia)}</span>
                      <button 
                        className="p-2 bg-gray-100 rounded-full hover:bg-red-600 hover:text-white transition"
                        onClick={() => handleAddToCart(product)}
                      >
                        <ShoppingCart size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default HomePage;