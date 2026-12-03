import { useEffect, useState } from "react"
import { Image, Pressable, ScrollView, Text, View } from "react-native"
import QRCode from "qrcode"
import { colors } from "../domain"

type LanAddress = { name: string; address: string }

const serif = "Georgia, 'Iowan Old Style', Palatino, serif"

export function QrJoin() {
  const [addresses, setAddresses] = useState<LanAddress[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [qr, setQr] = useState("")
  const port = window.location.port || "8081"
  const primary = addresses?.[0]

  useEffect(() => {
    document.title = "CareVia — open on a phone"
    fetch("/qrcode/host.json")
      .then((response) => {
        if (!response.ok) throw new Error("missing")
        return response.json() as Promise<{ addresses: LanAddress[] }>
      })
      .then((body) => setAddresses(body.addresses ?? []))
      .catch(() => setFailed(true))
  }, [])

  useEffect(() => {
    if (!primary) return
    const target = `exp://${primary.address}:${port}`
    QRCode.toDataURL(target, {
      margin: 1,
      width: 280,
      color: { dark: colors.ink, light: "#ffffff" },
    }).then(setQr).catch(() => setQr(""))
  }, [primary, port])

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.paper }} contentContainerStyle={{ padding: 28, paddingBottom: 64, maxWidth: 720, width: "100%", alignSelf: "center" }}>
      <Text style={{ fontFamily: serif, fontSize: 40, lineHeight: 46, color: colors.ink }}>Open CareVia on a phone</Text>
      <Text style={{ marginTop: 12, fontSize: 17, lineHeight: 26, color: colors.inkSoft }}>
        The phone and this computer have to be on the same Wi-Fi. localhost on the phone is the phone itself, so use the network address below.
      </Text>

      {failed ? <Text style={note}>This page could not read the network address. Stop Expo and start it again from the apps/mobile folder.</Text> : null}
      {addresses && addresses.length === 0 ? <Text style={note}>This computer has no network address yet. Join a Wi-Fi network, then refresh.</Text> : null}

      {primary ? (
        <View style={card}>
          {qr ? <Image source={{ uri: qr }} style={{ width: 220, height: 220, alignSelf: "center" }} accessibilityLabel="Code for Expo Go" /> : null}
          <Text style={label}>Expo Go</Text>
          <AddressLine value={`exp://${primary.address}:${port}`} />
          <Text style={label}>Phone browser</Text>
          <AddressLine value={`http://${primary.address}:${port}`} />
          <Text style={label}>CareVia API</Text>
          <AddressLine value={`http://${primary.address}:8000`} />
          <Text style={{ marginTop: 8, color: colors.inkSoft, fontSize: 14, lineHeight: 21 }}>
            {primary.name}. Leave this computer on. The API has to be running on port 8000.
          </Text>
        </View>
      ) : null}

      {addresses && addresses.length > 1 ? (
        <View style={{ marginTop: 18 }}>
          <Text style={label}>Other addresses on this computer</Text>
          {addresses.slice(1).map((item) => (
            <Text key={`${item.name}-${item.address}`} style={{ color: colors.ink, fontSize: 16, lineHeight: 26 }}>
              {item.name}: {item.address}
            </Text>
          ))}
        </View>
      ) : null}

      <Text style={step}>1. On this computer, leave Expo running. The Django API should be on port 8000.</Text>
      <Text style={step}>2. Install Expo Go on the phone.</Text>
      <Text style={step}>3. Scan the code. Expo Go opens CareVia from this computer. The app calls the API address above.</Text>
      <Text style={step}>4. If the scan fails, type the phone-browser address into the phone’s browser. That is the same app.</Text>
    </ScrollView>
  )
}

function AddressLine({ value }: { value: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 12 }}>
      <Text selectable style={{ flex: 1, color: colors.ink, fontSize: 16, lineHeight: 24 }}>{value}</Text>
      <Pressable
        onPress={() => {
          navigator.clipboard?.writeText(value).then(() => {
            setCopied(true)
            window.setTimeout(() => setCopied(false), 1500)
          }).catch(() => setCopied(false))
        }}
        style={{ backgroundColor: colors.spruce, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8 }}
      >
        <Text style={{ color: colors.onTeal, fontWeight: "600" }}>{copied ? "Copied" : "Copy"}</Text>
      </Pressable>
    </View>
  )
}

const card = {
  marginTop: 22,
  backgroundColor: colors.foam,
  borderColor: colors.line,
  borderWidth: 1,
  borderRadius: 13,
  padding: 18,
} as const

const label = { marginTop: 14, marginBottom: 4, color: colors.inkSoft, fontSize: 13, letterSpacing: 0.2 } as const
const note = { marginTop: 16, color: colors.ink, fontSize: 16, lineHeight: 24 } as const
const step = { marginTop: 14, color: colors.ink, fontSize: 16, lineHeight: 24 } as const
