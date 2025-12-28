import PageLayout from "../components/PageLayout";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

// Fix default marker icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png"
});

export default function Track() {
  // Mock delivery location (example: Mumbai)
  const deliveryPosition = [19.076, 72.8777];

  return (
    <PageLayout title="Track Your Order">
      <div style={{ height: "400px", width: "100%", maxWidth: "800px" }}>
        <MapContainer
          center={deliveryPosition}
          zoom={13}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution="© OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <Marker position={deliveryPosition}>
            <Popup>
              Your order is here 🍔
            </Popup>
          </Marker>
        </MapContainer>
      </div>

      <p style={{ marginTop: "16px" }}>
        Live location tracking (frontend demo).
      </p>
    </PageLayout>
  );
}
