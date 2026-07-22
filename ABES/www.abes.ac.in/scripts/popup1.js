document.addEventListener("DOMContentLoaded", function () {

const popup = `
<div id="abesModal" class="pop_up_container">

  <div class="pop_up">

    <h1 class="closeBtn" onclick="closeAbes()">X</h1>

    <a href="https://erp.abes.ac.in/onlineenquiry/" target="_blank">
      <img src="assets/HomePage/ABES-EC.webp?v=2" alt="admission popup" class="img-fluid">
    </a>

    <center style="margin-bottom:10px">
      <a href="https://erp.abes.ac.in/onlineenquiry/" target="_blank"
         style="background:#28a745; padding:15px 20px; border-radius:10px; margin: 10px;">
        <button type="button"
                style="background:none; border:none; margin-top:20px; color:#fff;">
           Apply Now
        </button>
      </a>
      <a href="tel:8448494111"
         style="background:#28a745; padding:15px 20px; border-radius:10px;">
        <button type="button"
                style="background:none; border:none; margin-top:20px; color:#fff;">
          Toll Free - 8448494111
        </button>
      </a>
    </center>

  </div>

</div>

<style>
    .pop_up_container{
        position:fixed;
        background-color:#000000cf;
        inset:0;
        display:grid;
        place-items:center;
        z-index:99999;
    }

    .pop_up{
        width:clamp(300px, 90vw, 500px);
        padding:2rem;
        border-radius: 1rem;
        position:relative;
    }

    .closeBtn{
        position:absolute;
        top:0%;
        right:2%;
        font-size:32px;
        cursor:pointer;
        color:white;    
    }
</style>
`;

document.body.insertAdjacentHTML("beforeend", popup);

});
 
/* 👇 MOST IMPORTANT CLOSE FUNCTION */
function closeAbes(){
 const el = document.getElementById("abesModal");
 if(el){
   el.style.display = "none";
 }
}
