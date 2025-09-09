import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Star, TrendingUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Layout from "@/components/Layout";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";

const Shop = () => {
  const { toast } = useToast();

  const products = [
    {
      id: 1,
      name: "Premium Smartphone",
      image: product1,
      previousPrice: 45000,
      currentPrice: 35999,
      discount: 20,
      rating: 4.8,
      reviews: 245,
    },
    {
      id: 2,
      name: "Wireless Headphones",
      image: product2,
      previousPrice: 12000,
      currentPrice: 8999,
      discount: 25,
      rating: 4.6,
      reviews: 189,
    },
    {
      id: 3,
      name: "Smart Watch Pro",
      image: product3,
      previousPrice: 25000,
      currentPrice: 18999,
      discount: 24,
      rating: 4.9,
      reviews: 312,
    },
    {
      id: 4,
      name: "Laptop Ultra",
      image: product1,
      previousPrice: 85000,
      currentPrice: 69999,
      discount: 18,
      rating: 4.7,
      reviews: 156,
    },
    {
      id: 5,
      name: "Tablet Pro",
      image: product2,
      previousPrice: 35000,
      currentPrice: 27999,
      discount: 20,
      rating: 4.5,
      reviews: 203,
    },
    {
      id: 6,
      name: "Gaming Console",
      image: product3,
      previousPrice: 55000,
      currentPrice: 44999,
      discount: 18,
      rating: 4.9,
      reviews: 421,
    },
  ];

  const handleBuyNow = (productName: string) => {
    toast({
      title: "Added to Cart",
      description: `${productName} has been added to your cart.`,
    });
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Exclusive Shop
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Use your earnings to get amazing products at discounted prices!
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Card key={product.id} className="overflow-hidden hover:shadow-xl transition-all group">
              <div className="relative aspect-square overflow-hidden bg-muted">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <Badge className="absolute top-4 right-4 bg-destructive text-destructive-foreground">
                  -{product.discount}%
                </Badge>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(product.rating)
                            ? "fill-current text-yellow-500"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {product.rating} ({product.reviews})
                  </span>
                </div>

                <div className="flex items-baseline gap-3 mb-6">
                  <span className="text-3xl font-bold text-secondary">
                    KES {product.currentPrice.toLocaleString()}
                  </span>
                  <span className="text-lg text-muted-foreground line-through">
                    KES {product.previousPrice.toLocaleString()}
                  </span>
                </div>

                <Button
                  variant="success"
                  className="w-full gap-2"
                  size="lg"
                  onClick={() => handleBuyNow(product.name)}
                >
                  <ShoppingCart className="h-5 w-5" />
                  Buy Now
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <Card className="mt-12 p-8 bg-gradient-to-r from-secondary/5 to-primary/5 border-secondary/20">
          <div className="text-center">
            <TrendingUp className="h-12 w-12 text-secondary mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4">Earn More, Shop More!</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Complete more tasks to earn points and unlock exclusive discounts on premium products.
            </p>
            <Button variant="gradient" size="lg">
              Start Earning Now
            </Button>
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default Shop;