import { useState, useEffect } from "react";

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function fetchData() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(
            "Une erreur est survenue lors de la récupération des données",
          );
        }

        const result = await response.json();
        if (!ignore) {
          setData(result);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      ignore = true;
    };
  }, [url]);

  return { data, loading, error };
}

export default useFetch;




// import { useState, useEffect } from "react";

// function useFetch() {
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);


//   useEffect(() => {

//     let ignore = false;



//   async function fetchData() {
//     setLoading(true);
//     setError(null);

//     try {
//       const response = await fetch(url);

//       if (!response.ok) {
//         throw new Error("Une erreur est survenue lors de la récupération des données");
//       }

//       const result = await response.json();
//       if (!ignore) {
//     setData(result);
//   }

//     } catch (err) {
//       if (!ignore) {
//     setError(err.message);
//   }

//     } finally {
//       if (!ignore) {
//     setLoading(false);
//   }
//     }
//   }

//    return () => {
//     ignore = true;
//   };

//   fetchData();
// }, [url]);

//   return { data, loading, error };


// }

// export default useFetch;