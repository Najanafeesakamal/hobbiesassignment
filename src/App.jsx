import Cards from "./components/cards"
import './App.css'

function App() {
  

  return (
    <>
    <Cards 
    title="Photography"
    description="Capturing moments through the lens, exploring light and composition."
    imageUrl="https://images.unsplash.com/photo-1506744038136-462738734d1c?auto=format&fit=crop&w=800&q=60"
    />
    <Cards 
    title="Traveling"
    description="Exploring new places, cultures, and cuisines around the world."
    imageUrl="https://images.unsplash.com/photo-1507525428034-b723cfbfa8c8?auto=format&fit=crop&w=800&q=60"
    />
    <Cards 
    title="Cooking"
    description="Experimenting with flavors and ingredients to create delicious meals."
    imageUrl="https://images.unsplash.com/photo-1512058564366-c9ef1f1f0b2?auto=format&fit=crop&w=800&q=60"
    />
    <Cards 
    title="Gardening"
    description="Nurturing plants and creating beautiful outdoor spaces."
    imageUrl="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=60"
    />
     
    </>
  )
}

export default App
