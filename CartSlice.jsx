import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [], // Array to hold cart items
  totalQuantity: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // 1. Reducer to add a new item to the cart
    addItem: (state, action) => {
      const newItem = action.payload;
      const existingItem = state.items.find(item => item.id === newItem.id);
      
      state.totalQuantity++;
      
      if (!existingItem) {
        // If item doesn't exist, add it with quantity 1
        state.items.push({
          id: newItem.id,
          name: newItem.name,
          price: newItem.price,
          image: newItem.image,
          quantity: 1,
          totalPrice: newItem.price
        });
      } else {
        // If item exists, just increase the quantity and total price
        existingItem.quantity++;
        existingItem.totalPrice += newItem.price;
      }
    },

    // 2. Reducer to remove an item entirely from the cart
    removeItem: (state, action) => {
      const id = action.payload;
      const existingItem = state.items.find(item => item.id === id);
      
      if (existingItem) {
        state.totalQuantity -= existingItem.quantity;
        state.items = state.items.filter(item => item.id !== id);
      }
    },

    // 3. Reducer to update the quantity of a specific item (+ or -)
    updateQuantity: (state, action) => {
      const { id, amount } = action.payload; // amount will be 1 or -1
      const existingItem = state.items.find(item => item.id === id);

      if (existingItem) {
        existingItem.quantity += amount;
        existingItem.totalPrice += (existingItem.price * amount);
        state.totalQuantity += amount;

        // If quantity drops to 0, remove the item from the cart
        if (existingItem.quantity <= 0) {
          state.items = state.items.filter(item => item.id !== id);
        }
      }
    }
  }
});

// Export the actions so they can be dispatched from components
export const { addItem, removeItem, updateQuantity } = cartSlice.actions;

// Export the reducer to be added to the store
export default cartSlice.reducer;