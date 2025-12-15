function wa(){
    const no = "6281377033153";
    const text = encodeURIComponent(
      "Halo, saya tertarik menggunakan jasa website Anda."
    );
    window.open(`https://wa.me/${no}?text=${text}`, "_blank");
  }
  
  /* Scroll Animation */
  const observer = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add("show");
      }
    });
  },{threshold:0.15});
  
  document.querySelectorAll(".scroll-anim").forEach(el=>{
    observer.observe(el);
  });
  