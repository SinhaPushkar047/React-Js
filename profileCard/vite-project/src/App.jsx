import { useState } from 'react'
import './App.css'
import Card from './component/Card'
import image from './assets/image.png'

function App() {

  return (
    <>
      <Card name='Pushkar Sinha' username='SinhaPushkar047' img='https://instagram.fixr3-2.fna.fbcdn.net/v/t51.82787-19/654474335_18093014153013828_8334719316750663270_n.jpg?_nc_cat=102&_nc_map=urlgen_bucketless&ig_cache_key=GF98AidEqoEhgEdAAGZ_gjEP36pzbmNDAQAB0j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4xMDgwLkMzIn0%3D&_nc_ohc=jstuvrdRgEUQ7kNvwFW9W4-&_nc_oc=AdqALhFpNLZB5lg0X6F44onhineYcSSCVY6yxnYaZllt6QNAOEu6bJRt9b4O2BRe44c&_nc_zt=24&_nc_ht=instagram.fixr3-2.fna&_nc_gid=DNFKBcNNym3Uj6xnFk4FWg&_nc_ss=7b7a8&_nc_ct=FQQlChUKLDwVAhUCAAAA&oh=00_AQWFBCeZ3AFn8l_epbP9bqJ2D7zXYts5YUV3GSfDlZRP6g&oe=6B32151A' img2={image} insta="https://www.instagram.com/pushkar.sinha_/" github="https://github.com/SinhaPushkar047" linkedin="https://www.linkedin.com/in/sinhapushkar047/"/>
    </>
  )
}

export default App
