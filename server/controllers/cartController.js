import Cart from "../models/ShoppingCart.js";

/* ADD TO CART */

export const addToCart = async (
  req,
  res
) => {
  try {
    const {
      productName,
      price,
      quantity,
      image,
    } = req.body;

    const cartItem =
      await Cart.create({
        user: req.user._id,
        productName,
        price,
        quantity,
        image,
      });

    res.status(201).json(cartItem);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/* GET CART */

export const getCartItems = async (
  req,
  res
) => {
  try {
    const items =
      await Cart.find({
        user: req.user._id,
      });

    res.json(items);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/* DELETE ITEM */

export const removeCartItem = async (
  req,
  res
) => {
  try {
    const item =
      await Cart.findById(
        req.params.id
      );

    if (!item) {
      return res.status(404).json({
        message:
          "Item not found",
      });
    }

    await item.deleteOne();

    res.json({
      message:
        "Item removed",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};