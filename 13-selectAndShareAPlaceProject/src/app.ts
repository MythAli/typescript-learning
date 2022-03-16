// All packages used for this project are older versions so that certain APIs, and libraries work, not sure why some of them were't working. The webpack.config.json file was impacted as well.
import axios from 'axios';

const form = document.querySelector('form')!;
const addressInput = document.getElementById('address')! as HTMLInputElement;

const GOOGLE_API_KEY = 'YOUR_API_KEY';

type GoogleGeocodingResponse = {
  results: { geometry: { location: { lat: number; lng: number } } }[];
  status: 'OK' | 'ZERO_RESULTS';
};

const searchAddressHandler = (event: Event) => {
  event.preventDefault();
  const enteredAddress = addressInput.value;

  // We use encodedURI to remove adjust the string so that all its characters are compatible with URLs.
  axios
    .get<GoogleGeocodingResponse>(
      `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURI(
        enteredAddress,
      )}&key=${GOOGLE_API_KEY}`,
    )
    .then(response => {
      if (response.data.status !== 'OK') {
        throw new Error('Could not fetch loation');
      }
      const coordinates = response.data.results[0].geometry.location;
      // To fix "Cannot find name 'google'", we need to install a types package "@types/googlemaps"
      const map = new google.maps.Map(
        document.getElementById('map') as HTMLElement,
        {
          center: coordinates,
          zoom: 16,
        },
      );
      new google.maps.Marker({
        position: coordinates,
        map: map,
      });
    })
    .catch(err => {
      alert(err.message);
      console.log(err);
    });
};

form.addEventListener('submit', searchAddressHandler);
