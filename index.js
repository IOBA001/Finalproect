
            function toggleMenu(){
               let link = document.getElementById('dropdownContent')
                                 
          if (link.style.display === 'block') {
            link.style.display = 'none';
          }  else{
            link.style.display = 'block'
          }
        }
         function getCookie(name) {
      const value = "; " + document.cookie;
      const parts = value.split("; " + name + "=");
      if (parts.length === 2) return parts.pop().split(";").shift();
    }

    
    function setCookie(name, value, days) {
      const expires = new Date(Date.now() + days * 864e5).toUTCString();
      document.cookie = name + "=" + value + "; expires=" + expires + "; path=/";
    }

    
    window.onload = function() {
      if (!getCookie('cookieConsent')) {
        document.getElementById('cookie-banner').style.display = 'block';
      }

      document.getElementById('accept-cookies').onclick = function() {
        setCookie('cookieConsent', 'true', 365);
        document.getElementById('cookie-banner').style.display = 'none';
      };
    };
     const people = [
    { name: "Alice", sport: "rugby" },
    { name: "Bob", sport: "football" },
    { name: "Charlie", sport: "rugby" },
    { name: "Dana", sport: "basketball" }
];

const rugbyFans = people.filter(person => person.sport === "rugby");

console.log(rugbyFans);