import React from 'react'

const Footer = () => {
  return (
    <div>
         <section class="row  p-4  bg-info">
            {/* <!-- child 1  --> */}
            <div class="col-md-4">
                <h2 class="text-center text-white">About us</h2>
                <p class="text-black">As the skin care product industry we make sure that our product are more available and aafordable to all people . If ther is any inconvinients please feel free to report to us since it is our duty to check on your needs and arguments.</p>
            </div>
            {/* <!-- child 2 --> */}
            <div class="col-md-4">
                <h2 class="text-center  text-white">More Information </h2>
                <form action="">
                    <input type="Email" class="form-control" placeholder="Enter your email"/><br/>
                    <textarea name="" id="" class="form-control" placeholder="Leave a comment"></textarea><br/><br/>
                    <input type="submit" class="btn btn-warning" value="send message"/>
                </form>
            </div>
            {/* <!-- child 3  --> */}
            <div class="col-md-4">
                <h2 class="text-center  text-white">Stay connected</h2>
                <a href="/">
                    <p>Beautyproducts@gmail.com</p>
                    <p>Phone no:0789865478 / 0756785432</p>
                    <img src="images/fb.png" alt=""/>

                </a>
                <a href="/">
                    <img src="images/in.png" alt=""/>
                </a>
                <a href="/">
                    <img src="images/x.png" alt=""/>
                </a>
                <p>The products are affordable at any price and can reach our customers at any place. One has to provide the address to where the product should be delivered and at which day together with the phone number for verification.</p>
            </div>
        </section>

         <footer class="p-4  bg-dark  text-center">
        <b class="text-white ">Developed by Synthia &copy; 2026</b>
    </footer>
    </div>
  )
}

export default Footer