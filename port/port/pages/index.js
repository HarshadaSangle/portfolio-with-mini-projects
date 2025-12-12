
import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import Image from "next/image";
import image1 from '@/pages/image/image1.jpg';
import Head from "next/head";
import { FaLinkedin } from "react-icons/fa6";
import { MdAttachEmail } from "react-icons/md";
import jsPDF from "jspdf";

export default function Index() {
  const [dark, setDark] = useState(false);
  const [popUp, setPopup] = useState(false);
  const [products, setProducts] = useState([]);
  const [currentProduct, setCurrentProduct] = useState({ name: "", quantity: 1, price: 0, gst: 12 });

  const HandelLinkedin = () => {
    window.open('https://www.linkedin.com/in/harshada-sangle-70489b339');
  }

  const HandelEmail = () => {
    window.open('mailto:harshadasangle844@gmail.com');
  }

  const addProduct = () => {
    if(!currentProduct.name || !currentProduct.price) {
      alert("Please enter valid product name and price");
      return;
    }
    setProducts([...products, currentProduct]);
    setCurrentProduct({ name: "", quantity: 1, price: 0, gst: 12 });
  }

  const generateInvoice = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("GST Invoice", 80, 10);
    
    let y = 20;
    let totalAmount = 0;

    products.forEach((p, index) => {
      const gstAmount = (p.price * p.quantity * p.gst) / 100;
      const total = p.price * p.quantity + gstAmount;
      totalAmount += total;
      doc.setFontSize(12);
      doc.text(`${index + 1}. ${p.name} - Qty: ${p.quantity}, Price: ₹${p.price}, GST: ${p.gst}%, Total: ₹${total.toFixed(2)}`, 10, y);
      y += 10;
    });

    doc.setFontSize(14);
    doc.text(`Grand Total: ₹${totalAmount.toFixed(2)}`, 10, y + 10);
    doc.save("Invoice.pdf");
  }

  return (
    <>
      <Head>
        <style>
          {`@import url('https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100..900;1,100..900&display=swap');`}
        </style>
      </Head>

      <div className="card mx-auto my-5" style={{ width: '50rem', backgroundColor: dark ? "black" : "white", color: dark ? "white" : "black" }}>
        <div className="container">
          <div className="text-center">
            <Image className="img-fluid mt-3 rounded-pill" src={image1} alt="image first" width={250} height={250} />
          </div>

          {/* Dark Mode Toggle */}
          <div className="form-check form-switch my-3">
            <input className="form-check-input" type="checkbox" checked={dark} onChange={() => setDark(!dark)} />
            <label className="form-check-label">{dark ? "Dark Mode" : "Light Mode"}</label>
          </div>

          <div className="card-body">
            <div className="card-title h1 text-center mb-5">Sangle Harshada</div>
            <div className="card-text h4">About Me</div>
            <p>
               Hi, I am Harshada. I am an IT graduate with training in Core Python, Django, React JS, and Data Science,
               seeking an opportunity to apply my technical skills in real-world projects.
               I aim to enhance my expertise, contribute to a growing organization, and
               build a successful career in the IT industry.
            </p>

            <div className="card-text h4 mt-5">Interests</div>
            <p>Reading Books, Listening Music, Watching Movies, Playing Games.</p>

            <div className="card-buttons my-3">
              <button className="btn btn-primary" onClick={HandelLinkedin}><FaLinkedin /></button>
              <button className="btn btn-primary ms-3" onClick={HandelEmail}><MdAttachEmail /></button>
            </div>

            <div className="card-text h4 mt-5">GST Based Mini Project</div>
            <p>This project is a React-based GST Calculator and Mini Invoice Generator
                designed to help users calculate taxes and generate invoices easily.
                Users can enter item details like name, quantity, and price,
                and the app automatically calculates the GST (CGST, SGST, or IGST) and
                the total amount. The project demonstrates React skills, state management, form handling, and
              dynamic calculation, making it a great addition to any developer portfolio
            </p>
            <button className="btn btn-success" onClick={() => setPopup(true)}>Calculate Gst & Make an Invoice</button>

            {popUp && (
              <div style={{position: "fixed",
                top: 0, 
                left: 0,
                width: "100%", 
                height: "100%",
                backgroundColor: "rgba(0,0,0,0.5)",
                display: "flex",
                justifyContent: "center", 
                alignItems: "center",
                zIndex: 1000
              }}>
                <div style={{ backgroundColor: dark ? "black" : "white", color: dark ? "white" : "black", width: "600px", height: "90vh", borderRadius: "15px", padding: "20px", overflowY: "scroll" }}>
                  <button className="btn btn-danger float-end" onClick={() => setPopup(false)}>Exit</button>
                  <h4 className="text-center mb-4">GST Calculator & Mini Invoice</h4>
                  <form>
                    <input className="form-control mb-2" placeholder="Product Name" value={currentProduct.name} onChange={e => setCurrentProduct({ ...currentProduct, name: e.target.value })} />
                    <input type="number" className="form-control mb-2" placeholder="Quantity" value={currentProduct.quantity} onChange={e => setCurrentProduct({ ...currentProduct, quantity: parseInt(e.target.value) })} />
                    <input type="number" className="form-control mb-2" placeholder="Price" value={currentProduct.price} onChange={e => setCurrentProduct({ ...currentProduct, price: parseFloat(e.target.value) })} />
                    <select className="form-control mb-2" value={currentProduct.gst} onChange={e => setCurrentProduct({ ...currentProduct, gst: parseInt(e.target.value) })}>
                      <option value={12}>12%</option>
                      <option value={18}>18%</option>
                      <option value={21}>21%</option>
                    </select>
                  </form>
                  <button className="btn btn-primary me-2" onClick={addProduct}>Add Product</button>
                  <button className="btn btn-success" onClick={generateInvoice}>Download Invoice PDF</button>

                  <div className="mt-4">
                    <h5>Products List:</h5>
                    {products.map((p, index) => (
                      <p key={index}>{index + 1}. {p.name} - Qty: {p.quantity}, Price: ₹{p.price}, GST: {p.gst}%</p>
                    ))}
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </>
  );
}














