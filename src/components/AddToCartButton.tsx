import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Check } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { motion } from 'framer-motion';

interface AddToCartButtonProps {
  product: {
    id: string;
    name: string;
    price: string;
    image: string;
    storage?: string;
  };
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'sm' | 'default' | 'lg';
  className?: string;
}

const AddToCartButton = ({ 
  product, 
  variant = 'default', 
  size = 'default',
  className = ''
}: AddToCartButtonProps) => {
  const { addItem } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    addItem(product);
    setIsAdded(true);
    
    // Reset the added state after 2 seconds
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <Button
        onClick={handleAddToCart}
        variant={variant}
        size={size}
        className={`${className} ${
          isAdded 
            ? 'bg-green-600 hover:bg-green-700 text-white' 
            : 'bg-[#1e3a5f] hover:bg-[#2c5282] text-white'
        } transition-all duration-300`}
        disabled={isAdded}
      >
        <motion.div
          initial={false}
          animate={{ rotate: isAdded ? 360 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center gap-2"
        >
          {isAdded ? (
            <>
              <Check className="h-4 w-4" />
              <span>Added!</span>
            </>
          ) : (
            <>
              <ShoppingCart className="h-4 w-4" />
              <span>Add to Cart</span>
            </>
          )}
        </motion.div>
      </Button>
    </motion.div>
  );
};

export default AddToCartButton;
