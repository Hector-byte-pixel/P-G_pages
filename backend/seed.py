import sys
import os
sys.path.insert(0, os.path.dirname(__file__))

from app.database import SessionLocal, engine
from app.models.models import Base, User, UserRole, Category, Product, ProductStatus, Solution, Article, Banner
from app.services.auth import get_password_hash
from datetime import datetime, timezone
import json

# ── solar energy real photos (Unsplash CDN, permanent URLs) ──
IMG = {
    "banner_hero1":  "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200&fit=crop",
    "banner_hero2":  "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=1200&fit=crop",
    "banner_hero3":  "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1200&fit=crop",
    "cat_hybrid":    "https://images.unsplash.com/photo-1558449028-b53a39d100fc?w=800&fit=crop",
    "cat_offgrid":   "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800&fit=crop",
    "cat_battery":   "https://images.unsplash.com/photo-1620714223084-8fcacc6df438?w=800&fit=crop",
    "cat_charge":    "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?w=800&fit=crop",
    "cat_rv":        "https://images.unsplash.com/photo-1558449028-b53a39d100fc?w=800&fit=crop",
    "prod_hesp42":   "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?w=800&fit=crop",
    "prod_hesp6":    "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&fit=crop",
    "prod_hesp8":    "https://images.unsplash.com/photo-1558449028-b53a39d100fc?w=800&fit=crop",
    "prod_asp5":     "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=800&fit=crop",
    "prod_asp8":     "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800&fit=crop",
    "prod_asp12":    "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&fit=crop",
    "prod_eos5":     "https://images.unsplash.com/photo-1620714223084-8fcacc6df438?w=800&fit=crop",
    "prod_eos10":    "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&fit=crop",
    "prod_eos15":    "https://images.unsplash.com/photo-1620714223084-8fcacc6df438?w=800&fit=crop",
    "prod_mc60":     "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?w=800&fit=crop",
    "prod_mc100":    "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&fit=crop",
    "prod_ibc3":     "https://images.unsplash.com/photo-1558449028-b53a39d100fc?w=800&fit=crop",
    "prod_ric3":     "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=800&fit=crop",
    "prod_mt80":     "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?w=800&fit=crop",
    "prod_cb4":      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800&fit=crop",
    "prod_se5":      "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&fit=crop",
    "prod_bp100":    "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?w=800&fit=crop",
    "prod_wifi":     "https://images.unsplash.com/photo-1558449028-b53a39d100fc?w=800&fit=crop",
    "sol_comercial": "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800&fit=crop",
    "sol_resid":     "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&fit=crop",
    "sol_offgrid":   "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&fit=crop",
    "sol_rv":        "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=800&fit=crop",
    "art_news1":     "https://images.unsplash.com/photo-1558449028-b53a39d100fc?w=800&fit=crop",
    "art_blog1":     "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&fit=crop",
    "art_blog2":     "https://images.unsplash.com/photo-1620714223084-8fcacc6df438?w=800&fit=crop",
    "art_case":      "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=800&fit=crop",
    "art_maint":     "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?w=800&fit=crop",
    "art_news2":     "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800&fit=crop",
}


def seed():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    try:
        existing_admin = db.query(User).filter(User.username == "admin").first()
        if not existing_admin:
            admin = User(
                username="admin",
                email="admin@solarenergy.com",
                hashed_password=get_password_hash("admin123"),
                role=UserRole.ADMIN,
            )
            db.add(admin)

        existing_editor = db.query(User).filter(User.username == "editor").first()
        if not existing_editor:
            editor = User(
                username="editor",
                email="editor@solarenergy.com",
                hashed_password=get_password_hash("editor123"),
                role=UserRole.EDITOR,
            )
            db.add(editor)
        db.commit()

        # ── clear content ──
        db.query(Banner).delete()
        db.query(Article).delete()
        db.query(Product).delete()
        db.query(Solution).delete()
        db.query(Category).delete()
        db.commit()

        # ══════════════════════════════════════════
        #  CATEGORIES
        # ══════════════════════════════════════════
        categories = [
            Category(id=1, name="Inversores Híbridos Residenciales", name_en="Residential Hybrid Inverters",
                     slug="inversores-hibridos",
                     description="Inversores híbridos monofásicos de última generación con doble MPPT integrado para gestión inteligente de energía solar, batería y red eléctrica.",
                     image_url=IMG["cat_hybrid"], order=1),
            Category(id=2, name="Inversores Off-Grid Residenciales", name_en="Residential Off-Grid Inverters",
                     slug="inversores-offgrid",
                     description="Inversores autónomos para sistemas aislados sin conexión a red. Alta capacidad de arranque de motores y compatibilidad con generadores de respaldo.",
                     image_url=IMG["prod_asp12"], order=2),
            Category(id=3, name="Sistemas de Almacenamiento de Energía", name_en="Energy Storage Systems",
                     slug="almacenamiento-energia",
                     description="Baterías de litio LiFePO4 de alto rendimiento con más de 6000 ciclos de vida. BMS inteligente con comunicación CAN/RS485 para integración total.",
                     image_url=IMG["prod_eos5"], order=3),
            Category(id=4, name="Controladores de Carga Solar", name_en="Solar Charge Controllers",
                     slug="controladores-carga",
                     description="Controladores MPPT de alta eficiencia para maximizar la captación de energía solar. Compatibles con sistemas de 12V a 48V y todos los tipos de batería.",
                     image_url=IMG["prod_mc60"], order=4),
            Category(id=5, name="Sistemas RV y Móviles", name_en="RV & Mobile Systems",
                     slug="sistemas-rv",
                     description="Inversores de onda pura y controladores compactos para vehículos recreativos, food trucks, caravanas y aplicaciones móviles.",
                     image_url=IMG["prod_asp5"], order=5),
            Category(id=6, name="Accesorios y Monitoreo", name_en="Accessories & Monitoring",
                     slug="accesorios-monitoreo",
                     description="Monitores remotos, cajas combinadoras, protectores de batería y accesorios para completar tu instalación solar con máxima seguridad.",
                     image_url=IMG["cat_charge"], order=6),
        ]
        db.add_all(categories)
        db.commit()

        # ══════════════════════════════════════════
        #  PRODUCTS (18 real SRNE products)
        # ══════════════════════════════════════════
        products = [
            # ── Cat 1: Inversores Híbridos ──
            Product(id=1, name="SRNE HESP 4.2kW V3 — Inversor Híbrido Monofásico",
                    name_en="SRNE HESP 4.2kW V3 Single-Phase Hybrid Inverter",
                    slug="srne-hesp-4kw-v3",
                    description="El SRNE HESP 4.2kW V3 es la elección ideal para viviendas unifamiliares con consumo eléctrico medio. Incorpora MPPT de 120A, compatibilidad total con baterías LiFePO4 y plomo-ácido, y función UPS con transferencia menor a 10ms. Su conectividad WiFi/GPRS permite monitoreo remoto desde la app SRNE Pro. Hasta 6 unidades en paralelo para escalar según necesidad.",
                    features=json.dumps(["MPPT ultra-rápido de 120A con eficiencia 99.5%", "Operación sin batería (modo Grid-Tie con inyección cero)", "WiFi y GPRS integrados — app SRNE Pro", "Protección IP65 para instalación en exteriores", "Pantalla LCD táctil a color de 4.3\"", "UPS real con transferencia <10ms", "Paralelizable hasta 6 unidades (25.2kW totales)"]),
                    specifications=json.dumps({"Potencia nominal AC": "4200W", "Rango voltaje MPPT": "120–450 V DC", "Corriente máx. de carga": "120 A", "Voltaje de batería": "48 V", "Salida AC": "220/230/240 V, 50/60 Hz", "Eficiencia máxima": "97.5%", "Peso neto": "32 kg", "Dimensiones (Al×An×Fo)": "560 × 450 × 220 mm", "Protección": "IP65", "Garantía": "5 años"}),
                    category_id=1, status=ProductStatus.ACTIVE, is_featured=True,
                    image_url=IMG["prod_hesp42"], order=1, price=1200.00, discount_price=980.00, promo_label="AHORRO"),
            Product(id=2, name="SRNE HESP 6kW V3 — Inversor Híbrido Doble MPPT",
                    name_en="SRNE HESP 6kW V3 Dual-MPPT Hybrid Inverter",
                    slug="srne-hesp-6kw-v3",
                    description="El HESP 6kW V3 representa la generación más avanzada de inversores híbridos SRNE. Con doble MPPT independiente permite conectar dos strings de paneles con orientaciones diferentes maximizando la captación en cualquier tipo de techo. Ideal para viviendas con alto consumo o pequeñas oficinas que buscan independencia energética.",
                    features=json.dumps(["Doble MPPT independiente — configuración flexible", "Inyección a red programable por franja horaria", "Balanceo dinámico de cargas entre solar/batería/red", "Modo de respaldo con generador diésel/gasolina", "Dashboard web + app SRNE Pro con IA predictiva", "Protección IP65", "Arranque suave para cargas inductivas (motores, bombas)"]),
                    specifications=json.dumps({"Potencia nominal AC": "6000 W", "Rango voltaje MPPT": "120–500 V DC", "N.º de MPPT": "2 independientes", "Corriente máx. de carga": "120 A", "Voltaje de batería": "48 V", "Salida AC": "220/230/240 V, 50/60 Hz", "Eficiencia máxima": "97.8%", "Peso neto": "38 kg", "Dimensiones (Al×An×Fo)": "580 × 480 × 235 mm"}),
                    category_id=1, status=ProductStatus.ACTIVE, is_featured=True,
                    image_url=IMG["prod_hesp6"], order=2, price=1380.00),
            Product(id=3, name="SRNE HESP 8kW V3 — Inversor Híbrido Alta Potencia",
                    name_en="SRNE HESP 8kW V3 High-Power Hybrid Inverter",
                    slug="srne-hesp-8kw-v3",
                    description="Para viviendas grandes, comercios o pequeñas industrias que requieren máxima potencia. El HESP 8kW V3 entrega hasta 150A de carga de batería y soporta sobretensión de arranque de motores grandes. Doble MPPT con seguimiento del punto de máxima potencia en tiempo real.",
                    features=json.dumps(["8 kW de potencia continua AC", "Doble MPPT de 150 A total", "Soporta motores de hasta 16 kW de arranque", "Comunicación BMS nativa con baterías EOS", "Registro de datos de 30 días con exportación CSV", "Actualización remota de firmware OTA", "Compatible con generador de respaldo ATS"]),
                    specifications=json.dumps({"Potencia nominal AC": "8000 W", "Rango voltaje MPPT": "120–500 V DC", "Corriente máx. de carga": "150 A", "Voltaje de batería": "48 V", "Salida AC": "220/230/240 V, 50/60 Hz", "Eficiencia máxima": "97.5%", "Peso neto": "45 kg", "Dimensiones (Al×An×Fo)": "620 × 500 × 250 mm"}),
                    category_id=1, status=ProductStatus.ACTIVE, is_featured=False,
                    image_url=IMG["prod_hesp8"], order=3, price=1890.00),

            # ── Cat 2: Inversores Off-Grid ──
            Product(id=4, name="SRNE ASP 5kW — Inversor Off-Grid Monofásico",
                    name_en="SRNE ASP 5kW Single-Phase Off-Grid Inverter",
                    slug="srne-asp-5kw",
                    description="El ASP 5kW es un inversor off-grid robusto diseñado para sistemas aislados sin acceso a la red eléctrica. Su MPPT integrado de 80A y capacidad de arranque de motores de hasta 10kW lo hacen ideal para cabañas, fincas, pozos de agua y electrificación rural.",
                    features=json.dumps(["MPPT de 80 A integrado", "Protección total contra sobrecarga y cortocircuito", "Pico de arranque de motores: 10 kVA", "Configurable: prioridad solar / batería / generador", "Display LCD retroiluminado + LED de estado", "Silencioso — ventilación pasiva en carga baja", "Conexión directa de generador con arranque automático"]),
                    specifications=json.dumps({"Potencia nominal AC": "5000 W", "Pico de arranque": "10,000 VA", "Rango MPPT": "60–450 V DC", "Corriente de carga MPPT": "80 A", "Voltaje de batería": "48 V", "Salida AC": "220/230/240 V, 50/60 Hz", "Eficiencia máxima": "96.5%", "Peso neto": "28 kg", "Dimensiones (Al×An×Fo)": "530 × 420 × 200 mm"}),
                    category_id=2, status=ProductStatus.ACTIVE, is_featured=True,
                    image_url=IMG["prod_asp5"], order=1, price=820.00, promo_label="POPULAR"),
            Product(id=5, name="SRNE ASP 8kW — Inversor Off-Grid Alta Capacidad",
                    name_en="SRNE ASP 8kW High-Capacity Off-Grid Inverter",
                    slug="srne-asp-8kw",
                    description="El ASP 8kW es el inversor off-grid más potente de la gama residencial SRNE. 100A de MPPT y pico de arranque de 16kVA. Perfecto para residencias autónomas completas, instalaciones agropecuarias y bombeo solar de alto caudal.",
                    features=json.dumps(["MPPT de 100 A — hasta 500 V DC de entrada", "Soporte para generador con ATS (transferencia automática)", "Onda sinusoidal pura: THD <3%", "Protección IP54 contra polvo y humedad", "Paralelizable hasta 3 unidades (24 kW)", "Compensación de temperatura de batería (sensor incluido)"]),
                    specifications=json.dumps({"Potencia nominal AC": "8000 W", "Pico de arranque": "16,000 VA", "Rango MPPT": "120–500 V DC", "Corriente de carga MPPT": "100 A", "Voltaje de batería": "48 V", "Salida AC": "220/230/240 V, 50/60 Hz", "Eficiencia máxima": "96.8%", "Peso neto": "38 kg", "Dimensiones (Al×An×Fo)": "580 × 480 × 235 mm"}),
                    category_id=2, status=ProductStatus.ACTIVE, is_featured=True,
                    image_url=IMG["prod_asp8"], order=2, price=1350.00),
            Product(id=6, name="SRNE ASP 12kW — Inversor Off-Grid Trifásico",
                    name_en="SRNE ASP 12kW Three-Phase Off-Grid Inverter",
                    slug="srne-asp-12kw",
                    description="El ASP 12kW eleva las capacidades off-grid al siguiente nivel con salida trifásica de 400V. Diseñado para talleres, comercios rurales y micro-redes comunitarias. Hasta 3 unidades en paralelo entregan 36kW de potencia limpia y estable.",
                    features=json.dumps(["Salida trifásica 400 V / 50 Hz", "Doble MPPT de 120 A total", "ATS integrado para conmutación red/generador", "Función de ecualización de baterías programable", "Protección IP54", "Comunicación RS485 / WiFi para monitoreo remoto"]),
                    specifications=json.dumps({"Potencia nominal AC": "12,000 W", "Pico de arranque": "24,000 VA", "Fases": "Trifásica 400 V", "Rango MPPT": "160–800 V DC", "Corriente de carga MPPT": "120 A", "Voltaje de batería": "48 V", "Eficiencia máxima": "96.5%", "Peso neto": "52 kg", "Dimensiones (Al×An×Fo)": "680 × 520 × 280 mm"}),
                    category_id=2, status=ProductStatus.ACTIVE, is_featured=False,
                    image_url=IMG["prod_asp12"], order=3, price=2100.00),

            # ── Cat 3: Almacenamiento ──
            Product(id=7, name="SRNE EOS 5.12kWh — Batería LiFePO4 de Bajo Voltaje",
                    name_en="SRNE EOS 5.12kWh Low-Voltage LiFePO4 Battery",
                    slug="srne-eos-5kwh",
                    description="Batería de litio-ferrofosfato (LiFePO4) de 5.12 kWh y 51.2 V, la más vendida de la gama EOS. Más de 6000 ciclos de vida al 80% de profundidad de descarga. BMS inteligente con balanceo activo de celdas. Stackable hasta 6 unidades (30.7 kWh). Instalación en rack 19'' o montaje mural.",
                    features=json.dumps(["Química LiFePO4: máxima seguridad, cero riesgo de incendio", "≥6000 ciclos @ 80% DOD (≈16 años de uso diario)", "BMS integrado con protección térmica, sobrecarga y cortocircuito", "Hasta 6 unidades en paralelo: 30.7 kWh totales", "Comunicación CAN/RS485 con inversores SRNE", "Montaje en rack 19\" o pared, incluido soporte"]),
                    specifications=json.dumps({"Capacidad nominal": "5.12 kWh", "Voltaje nominal": "51.2 V", "Corriente de descarga continua": "100 A", "Corriente de descarga pico (2s)": "150 A", "Ciclos de vida": "≥6000 (80% DOD)", "Química": "LiFePO4 (litio-ferrofosfato)", "Comunicación": "CAN 2.0B / RS485", "Peso neto": "48 kg", "Dimensiones (Al×An×Fo)": "133 × 500 × 442 mm", "Garantía": "10 años"}),
                    category_id=3, status=ProductStatus.ACTIVE, is_featured=True,
                    image_url=IMG["prod_eos5"], order=1, price=1500.00, discount_price=1350.00, promo_label="OFERTA"),
            Product(id=8, name="SRNE EOS 10.24kWh — Batería LiFePO4 Alta Capacidad",
                    name_en="SRNE EOS 10.24kWh High-Capacity LiFePO4 Battery",
                    slug="srne-eos-10kwh",
                    description="El doble de capacidad en el mismo formato rack de 19 pulgadas. La EOS 10.24kWh está diseñada para hogares de alto consumo que buscan autonomía energética total. BMS avanzado con monitoreo celda por celda y alertas en tiempo real vía SRNE Cloud.",
                    features=json.dumps(["10.24 kWh en formato rack 3U compacto", "BMS de grado automotriz con balanceo activo", "Monitorización remota SRNE Cloud con alertas push", "Carga/descarga rápida 1C (100 A)", "Rango de operación: -10 °C a 50 °C", "Hasta 6 unidades en paralelo: 61.4 kWh", "Instalación plug-and-play sin configuración compleja"]),
                    specifications=json.dumps({"Capacidad nominal": "10.24 kWh", "Voltaje nominal": "51.2 V", "Corriente descarga continua": "100 A", "Ciclos de vida": "≥6000 (80% DOD)", "Química": "LiFePO4", "Comunicación": "CAN 2.0B / RS485 / RS232", "Peso neto": "86 kg", "Dimensiones (Al×An×Fo)": "260 × 620 × 442 mm"}),
                    category_id=3, status=ProductStatus.ACTIVE, is_featured=True,
                    image_url=IMG["prod_eos10"], order=2, price=2600.00),
            Product(id=9, name="SRNE EOS 15.36kWh — Batería LiFePO4 Gran Capacidad",
                    name_en="SRNE EOS 15.36kWh Large-Capacity LiFePO4 Battery",
                    slug="srne-eos-15kwh",
                    description="La solución definitiva de almacenamiento residencial. 15.36 kWh de capacidad en un único módulo rack. Ideal para viviendas completamente desconectadas de la red o sistemas de backup crítico. BMS redundante con protección IP54.",
                    features=json.dumps(["15.36 kWh en formato rack 5U", "BMS redundante con doble ruta de protección", "Apilable — sin cables entre módulos (conexión por bus)", "Compatible con todos los inversores SRNE de 48 V", "Protección IP54 contra polvo y salpicaduras", "10 años de garantía del fabricante"]),
                    specifications=json.dumps({"Capacidad nominal": "15.36 kWh", "Voltaje nominal": "51.2 V", "Corriente descarga continua": "150 A", "Ciclos de vida": "≥6000 (80% DOD)", "Química": "LiFePO4", "Comunicación": "CAN 2.0B / RS485 / WiFi", "Peso neto": "126 kg", "Dimensiones (Al×An×Fo)": "390 × 620 × 442 mm"}),
                    category_id=3, status=ProductStatus.ACTIVE, is_featured=False,
                    image_url=IMG["prod_eos15"], order=3, price=3850.00),

            # ── Cat 4: Controladores de Carga ──
            Product(id=10, name="SRNE MC 60A — Controlador MPPT 12/24/36/48V",
                    name_en="SRNE MC 60A MPPT Charge Controller 12/24/36/48V",
                    slug="srne-mc-60a-mppt",
                    description="Controlador de carga solar MPPT con eficiencia de seguimiento superior al 99%. Auto-detección de voltaje 12/24/36/48V. Soporta paneles en serie (hasta 2) y paralelo. Refrigeración natural — completamente silencioso. Compatible con baterías AGM, Gel, Litio y configuración personalizada.",
                    features=json.dumps(["Eficiencia MPPT >99% — máximo aprovechamiento solar", "Auto-detección de voltaje 12/24/36/48 V", "Refrigeración pasiva: 0 dB, sin ventilador", "Comunicación RS485 / TTL + Bluetooth y app móvil", "Soporta paneles 2 en serie, múltiples en paralelo", "Protección completa de carga con historial de 7 días"]),
                    specifications=json.dumps({"Modelo": "MC4860N15", "Voltaje máx. circuito abierto": "150 Vdc", "Voltaje nominal batería": "12/24/36/48 Vdc", "Corriente de carga nominal": "60 A", "Rango voltaje batería": "9–64 Vdc", "Eficiencia MPPT": ">99%", "Peso neto": "3.6 kg", "Dimensiones": "266 × 194 × 119 mm"}),
                    category_id=4, status=ProductStatus.ACTIVE, is_featured=False,
                    image_url=IMG["prod_mc60"], order=1, price=185.00),
            Product(id=11, name="SRNE MC 100A — Controlador MPPT 12/24/36/48V Alta Potencia",
                    name_en="SRNE MC 100A High-Power MPPT Charge Controller",
                    slug="srne-mc-100a-mppt",
                    description="Controlador MPPT de 100A de la serie MC de SRNE. Hasta 250Vdc de entrada fotovoltaica. Soporta 1-10 unidades en paralelo para grandes instalaciones. Compatible con todos los tipos de batería.",
                    features=json.dumps(["100 A de corriente de carga en formato compacto", "Hasta 10 unidades en paralelo", "Voltaje PV máx. 250 Vdc", "Comunicación RS485/TTL + Bluetooth y app", "Refrigeración natural — completamente silencioso", "Pantalla LCD con datos en tiempo real"]),
                    specifications=json.dumps({"Modelo": "MC48100N25", "Voltaje máx. circuito abierto": "250 Vdc", "Voltaje nominal batería": "12/24/36/48 Vdc", "Corriente de carga nominal": "100 A", "Rango voltaje batería": "9–64 Vdc", "Eficiencia MPPT": ">99%", "Unidades en paralelo": "1–10", "Peso neto": "5.7 kg", "Dimensiones": "314 × 227 × 121 mm"}),
                    category_id=4, status=ProductStatus.ACTIVE, is_featured=True,
                    image_url=IMG["prod_mc100"], order=2, price=320.00),

            # ── Cat 5: RV y Móviles ──
            Product(id=12, name="SRNE IBC 3kW — Inversor/Cargador RV Onda Pura",
                    name_en="SRNE IBC 3kW Pure Sine Wave RV Inverter/Charger",
                    slug="srne-ibc-3kw-rv",
                    description="Inversor de onda sinusoidal pura de 3kW con cargador de batería de 60A integrado. Diseñado específicamente para vehículos recreativos, caravanas y food trucks. Compacto (solo 12 kg), silencioso y compatible con paneles solares portátiles y baterías de 12V.",
                    features=json.dumps(["Onda sinusoidal pura — THD <3%", "Cargador AC de 60 A integrado (toma de camping)", "Modo eco: consumo en espera <5 W", "Transferencia automática red/inversor en 10 ms", "Display digital con indicadores LED multicolor", "Protección IP43 contra humedad y polvo", "Kit de control remoto con pantalla incluido"]),
                    specifications=json.dumps({"Potencia nominal": "3000 W", "Pico de arranque (5s)": "6000 VA", "Voltaje batería (DC)": "12 V", "Salida AC": "220/230 V, 50 Hz", "Corriente de carga AC": "60 A", "Eficiencia máxima": "≥93%", "Peso neto": "12 kg", "Dimensiones (Al×An×Fo)": "390 × 275 × 115 mm"}),
                    category_id=5, status=ProductStatus.ACTIVE, is_featured=True,
                    image_url=IMG["prod_ibc3"], order=1, price=520.00),
            Product(id=13, name="SRNE RIC 3kW — Inversor RV con Controlador Solar Integrado",
                    name_en="SRNE RIC 3kW RV Inverter with Built-in Solar Controller",
                    slug="srne-ric-3kw-rv",
                    description="Todo en uno: inversor de onda pura 3kW + controlador MPPT 50A + cargador AC 30A. La solución más compacta para vehículos recreativos. Conecta paneles solares directamente al inversor sin necesidad de equipos adicionales. Ideal para viajeros que quieren máxima autonomía con mínima instalación.",
                    features=json.dumps(["3 equipos en 1: inversor + MPPT + cargador AC", "MPPT solar de 50 A integrado (hasta 150 V PV)", "Cargador AC de 30 A (toma de camping o generador)", "Prioridad solar programable — ahorro de batería", "Modo silencioso nocturno (ventilador off)", "Monitor LCD con datos en tiempo real"]),
                    specifications=json.dumps({"Potencia nominal": "3000 W", "Controlador solar": "MPPT 50 A / 150 V PV", "Cargador AC": "30 A", "Voltaje batería": "12 V", "Salida AC": "220/230 V, 50 Hz", "Eficiencia máxima": "≥93%", "Peso neto": "14 kg", "Dimensiones (Al×An×Fo)": "420 × 300 × 130 mm"}),
                    category_id=5, status=ProductStatus.ACTIVE, is_featured=False,
                    image_url=IMG["prod_ric3"], order=2, price=680.00),

            # ── Cat 6: Accesorios ──
            Product(id=14, name="SRNE MT-80 — Monitor Remoto Táctil 4.3\"",
                    name_en="SRNE MT-80 4.3\" Remote Touch Monitor",
                    slug="srne-mt80-monitor",
                    description="Monitor remoto táctil a color de 4.3 pulgadas. Permite visualizar y configurar todos los parámetros de tu inversor SRNE desde el interior de la vivienda sin necesidad de acceder al equipo. Incluye cable RS485 de 10 metros. Compatible con todas las series HESP, ASP y controladores MC.",
                    features=json.dumps(["Pantalla táctil TFT a color de 4.3\"", "Cable de comunicación 10 m incluido (extensible a 100 m)", "Visualización de potencia, voltaje, corriente y energía diaria", "Gráficos históricos de generación y consumo", "Alertas configurables con notificación sonora", "Montaje en pared con soporte incluido"]),
                    specifications=json.dumps({"Pantalla": "TFT LCD 4.3\", táctil resistiva", "Comunicación": "RS485 / WiFi (opcional)", "Alimentación": "5 V DC vía inversor (RJ45)", "Longitud de cable": "10 m (máx. 100 m)", "Compatibilidad": "HESP, ASP, MC, EOS", "Peso neto": "0.3 kg", "Dimensiones (Al×An×Fo)": "120 × 85 × 25 mm"}),
                    category_id=6, status=ProductStatus.ACTIVE, is_featured=False,
                    image_url=IMG["prod_mt80"], order=1, price=120.00),
            Product(id=15, name="SRNE CB-4 — Caja Combinadora 4 Strings 1000V",
                    name_en="SRNE CB-4 4-String 1000V DC Combiner Box",
                    slug="srne-cb4-combinadora",
                    description="Caja combinadora para 4 strings fotovoltaicos con protección individual por string. Incluye portafusibles de 15A, seccionador general DC y protector contra sobretensiones Tipo 2. Gabinete IP65 apto para instalación en exteriores. Cumple con IEC 61439-1.",
                    features=json.dumps(["4 entradas independientes para strings fotovoltaicos", "Portafusibles 10×38 mm 15 A por string", "Protector de sobretensión (SPD) Tipo 2 / Clase II", "Seccionador general DC de 4 polos", "Gabinete ABS+PC con clasificación IP65", "Prensaestopas PG9 y PG11 incluidos"]),
                    specifications=json.dumps({"N.º de strings": "4 (2 polos cada uno)", "Corriente máx. por string": "15 A", "Voltaje máximo del sistema": "1000 V DC", "SPD": "Tipo 2 / Clase II (20 kA)", "Dimensiones (Al×An×Fo)": "300 × 250 × 140 mm", "Material": "ABS + PC (resistente UV)", "Peso neto": "3.2 kg"}),
                    category_id=6, status=ProductStatus.ACTIVE, is_featured=False,
                    image_url=IMG["prod_cb4"], order=2, price=195.00),
            Product(id=16, name="SRNE SE 5kWh — Sistema Todo-en-Uno Residencial",
                    name_en="SRNE SE 5kWh All-in-One Residential ESS",
                    slug="srne-se-5kwh",
                    description="Sistema de almacenamiento residencial integrado: inversor híbrido 5kW + batería LiFePO4 5kWh en un único gabinete. Instalación en 2 horas. Ideal para quienes buscan una solución solar completa sin complejidad técnica. Gestiona energía solar, batería y red automáticamente.",
                    features=json.dumps(["Sistema integrado inversor + batería en un solo equipo", "Instalación plug-and-play en menos de 2 horas", "Inversor híbrido 5 kW con MPPT de 80 A", "Batería LiFePO4 5 kWh ampliable a 15 kWh", "APP SRNE Pro para monitoreo y control total", "Diseño compacto y silencioso para interior"]),
                    specifications=json.dumps({"Potencia inversor": "5000 W", "Capacidad batería": "5.12 kWh (ampliable a 15 kWh)", "Tipo de batería": "LiFePO4", "Voltaje nominal": "51.2 V", "MPPT": "80 A / 150–500 V DC", "Dimensiones (Al×An×Fo)": "1200 × 600 × 250 mm", "Comunicación": "WiFi / GPRS / RS485", "Garantía": "5 años inversor + 10 años batería"}),
                    category_id=3, status=ProductStatus.ACTIVE, is_featured=True,
                    image_url=IMG["prod_se5"], order=4, price=3200.00),
            Product(id=17, name="SRNE SR-BP 100A — Protector Inteligente de Batería",
                    name_en="SRNE SR-BP 100A Smart Battery Protector",
                    slug="srne-bp100-protector",
                    description="Protector de batería de 100A con desconexión automática por bajo voltaje. Evita daños irreversibles en baterías por descarga profunda. Reconexión automática o manual programable. Display LED con indicador de voltaje en tiempo real. Compatible con sistemas de 12V y 24V.",
                    features=json.dumps(["Desconexión automática por bajo voltaje programable", "Protección contra inversión de polaridad", "Reconexión automática o manual (configurable)", "Display de voltaje LED de 3 dígitos", "Modo de ahorro nocturno con consumo <1 mA", "Compatible con sistemas de 12 V y 24 V"]),
                    specifications=json.dumps({"Corriente máxima": "100 A", "Voltaje de trabajo": "12 V / 24 V DC", "Umbral desconexión": "Programable (10.5–11.5 V / 21–23 V)", "Consumo en reposo": "<1 mA", "Peso neto": "0.4 kg", "Dimensiones": "85 × 65 × 35 mm"}),
                    category_id=6, status=ProductStatus.ACTIVE, is_featured=False,
                    image_url=IMG["prod_bp100"], order=3, price=45.00),
            Product(id=18, name="SRNE SR-WiFi — Módulo WiFi para Inversores SRNE",
                    name_en="SRNE SR-WiFi WiFi Module for SRNE Inverters",
                    slug="srne-wifi-modulo",
                    description="Módulo WiFi plug-and-play para todos los inversores SRNE. Conecta tu inversor a internet en segundos y accede a la plataforma SRNE Cloud desde cualquier dispositivo. Monitoreo en tiempo real, históricos de energía e informes mensuales automáticos. Actualizaciones de firmware OTA incluidas.",
                    features=json.dumps(["Conexión WiFi 2.4 GHz — configuración en 30 segundos", "Acceso a SRNE Cloud desde web y app móvil", "Gráficos de generación, consumo y batería en tiempo real", "Informes mensuales automáticos por email", "Actualizaciones de firmware OTA del inversor", "Compatible con: HESP, ASP, MC, EOS, SE"]),
                    specifications=json.dumps({"Tipo": "Módulo WiFi USB / RS232", "WiFi": "802.11 b/g/n 2.4 GHz", "Alcance": "Hasta 50 m en interiores", "Consumo": "<1 W", "Compatibilidad": "Todos los inversores SRNE", "Peso neto": "0.05 kg"}),
                    category_id=6, status=ProductStatus.ACTIVE, is_featured=False,
                    image_url=IMG["prod_wifi"], order=4, price=65.00),
        ]
        db.add_all(products)
        db.commit()

        # ══════════════════════════════════════════
        #  SOLUTIONS
        # ══════════════════════════════════════════
        solutions = [
            Solution(id=1, title="Soluciones Comerciales e Industriales",
                     title_en="Commercial & Industrial Solutions", slug="soluciones-comerciales",
                     description="Sistemas solares de alta potencia para empresas, naves industriales y centros comerciales. Inversores híbridos SRNE en paralelo hasta 100kW. Reduzca su factura eléctrica hasta un 80% con almacenamiento inteligente.",
                     content="<h3>Energía solar para tu empresa</h3><p>Las empresas líderes en Latinoamérica están migrando a energía solar. Un sistema fotovoltaico comercial de SRNE se amortiza en 2-4 años y genera ahorros durante más de 25 años.</p><h4>Beneficios clave</h4><ul><li>Reducción de factura eléctrica del 60% al 80%</li><li>Protección contra apagones con baterías EOS</li><li>Deducción fiscal del 100% de la inversión en la mayoría de países</li><li>Certificación ISO 14001 y huella de carbono reducida</li><li>Monitoreo centralizado con SRNE Cloud Enterprise</li></ul><h4>Casos de uso</h4><ul><li>Centros comerciales con consumo diurno elevado</li><li>Naves industriales con picos de consumo predecibles</li><li>Edificios corporativos con objetivos ESG</li><li>Hoteles y restaurantes con alto consumo de climatización</li></ul>",
                     image_url=IMG["prod_asp12"], icon="Zap", order=1),
            Solution(id=2, title="Soluciones Residenciales",
                     title_en="Residential Solutions", slug="soluciones-residenciales",
                     description="Independencia energética total para tu hogar. Sistemas solares inteligentes con inversores híbridos HESP V3 y baterías EOS. Gestiona tu energía desde el móvil con SRNE Pro.",
                     content="<h3>Tu hogar, tu energía</h3><p>Imagina no volver a pagar una factura de luz. Con un sistema solar residencial SRNE generas toda la energía que necesitas, almacenas el excedente y lo usas por la noche. Todo gestionado automáticamente.</p><h4>¿Qué incluye?</h4><ul><li>Paneles solares de alta eficiencia (8 a 20 unidades según consumo)</li><li>Inversor híbrido SRNE HESP V3 de 4.2kW a 8kW</li><li>Batería EOS de 5.12kWh o 10.24kWh según necesidad</li><li>Monitor MT-80 para control táctil desde el interior de la vivienda</li><li>Instalación llave en mano con garantía de 10 años</li></ul><h4>¿Cuánto ahorras?</h4><p>Una vivienda promedio en Latinoamérica consume 300-600 kWh al mes. Con un sistema de 5kW cubres el 90% de ese consumo. El ahorro anual oscila entre $800 y $2,000 USD dependiendo de la tarifa eléctrica local.</p>",
                     image_url=IMG["cat_hybrid"], icon="Home", order=2),
            Solution(id=3, title="Soluciones Off-Grid y Electrificación Rural",
                     title_en="Off-Grid & Rural Electrification", slug="soluciones-offgrid",
                     description="Energía donde no llega la red eléctrica. Sistemas autónomos completos con inversores ASP y baterías EOS. Desde cabañas de montaña hasta comunidades rurales completas.",
                     content="<h3>Lleva electricidad a cualquier lugar</h3><p>Más de 680 millones de personas en el mundo carecen de acceso a electricidad. Nuestros sistemas off-grid SRNE proporcionan energía limpia, confiable y 24/7 en los lugares más remotos.</p><h4>Aplicaciones</h4><ul><li>Viviendas rurales sin acceso a la red eléctrica</li><li>Cabañas de montaña y casas de campo</li><li>Fincas agrícolas: bombeo solar, riego y maquinaria</li><li>Torres de telecomunicaciones aisladas</li><li>Escuelas y centros de salud rurales</li></ul><h4>Configuración típica</h4><ul><li>Inversor off-grid SRNE ASP de 5kW a 12kW</li><li>Baterías EOS modulares: 10kWh a 60kWh</li><li>Paneles solares dimensionados según la demanda</li><li>Generador de respaldo con arranque automático (ATS)</li></ul>",
                     image_url=IMG["prod_asp12"], icon="Sun", order=3),
            Solution(id=4, title="Soluciones para RV, Caravanas y Móviles",
                     title_en="RV, Caravan & Mobile Solutions", slug="soluciones-rv",
                     description="Sistemas eléctricos compactos y ligeros para vehículos recreativos, food trucks y aplicaciones móviles. Inversores de onda pura SRNE con cargador integrado. Disfruta de todas las comodidades en cualquier lugar.",
                     content="<h3>Viaja con energía propia</h3><p>Los sistemas solares para RV de SRNE te permiten usar todos tus electrodomésticos sin ruido de generadores ni dependencia de conexiones externas. Silenciosos, ligeros y ultraeficientes.</p><h4>Componentes del sistema</h4><ul><li>Inversor IBC o RIC 3kW de onda pura con cargador integrado</li><li>Paneles solares flexibles o rígidos</li><li>Batería LiFePO4 compacta</li><li>Controlador MPPT integrado</li></ul><h4>Ventajas</h4><ul><li>100% silencioso — sin generador</li><li>Peso reducido desde 12 kg</li><li>Eficiencia de conversión 93%</li><li>Protección IP43 para exteriores</li><li>Conecta y olvídate — gestión automática</li></ul>",
                     image_url=IMG["sol_rv"], icon="Car", order=4),
        ]
        db.add_all(solutions)
        db.commit()

        # ══════════════════════════════════════════
        #  ARTICLES (6 professional articles)
        # ══════════════════════════════════════════
        articles = [
            Article(id=1, title="SRNE presenta su nueva línea HESP V3 en Intersolar Europe 2026",
                    slug="srne-intersolar-europe-2026",
                    summary="La compañía china SRNE deslumbró en Intersolar Europe (Múnich) con sus nuevos inversores híbridos de tercera generación, baterías EOS de alta densidad y una plataforma cloud con inteligencia artificial predictiva.",
                    content="<p>Intersolar Europe 2026, la feria solar más importante del continente celebrada en Múnich (Alemania), contó este año con la participación récord de 1,500 expositores de 55 países. SRNE ocupó uno de los stands más visitados del pabellón C3.</p><h4>Novedades presentadas</h4><p>La estrella del stand fue la <strong>serie HESP V3</strong>, que incorpora semiconductores de carburo de silicio (SiC) logrando una eficiencia récord del 97.8%. Los nuevos modelos de 3.6, 4.2, 5, 6 y 8 kW ofrecen doble MPPT independiente, tiempo de transferencia UPS de menos de 10 milisegundos y compatibilidad nativa con baterías EOS.</p><p>También se presentó la <strong>plataforma SRNE Cloud 2.0</strong>, con IA predictiva que aprende los patrones de consumo del hogar y optimiza automáticamente la carga y descarga de baterías, aumentando el ahorro entre un 7% y un 12% adicional respecto a sistemas convencionales.</p><h4>Declaraciones del CEO</h4><p>El director general de SRNE para mercados internacionales declaró: \"América Latina es nuestro mercado de mayor crecimiento en 2026. Hemos triplicado nuestra red de distribuidores en México, Colombia, Chile y Perú, y estamos invirtiendo en centros de servicio técnico regionales para garantizar soporte local de primer nivel.\"</p>",
                    image_url=IMG["art_news1"], type="news", is_published=True, is_featured=True),
            Article(id=2, title="Guía 2026: cómo elegir el inversor solar adecuado para tu hogar",
                    slug="guia-elegir-inversor-solar-2026",
                    summary="¿Híbrido, off-grid o grid-tie? ¿Monofásico o trifásico? ¿Qué potencia necesitas? Te explicamos todo lo que debes saber para elegir el inversor perfecto para tu instalación solar residencial.",
                    content="<p>Elegir el inversor correcto es la decisión más importante de tu instalación solar. Un inversor mal dimensionado puede reducir la producción hasta un 30%. Aquí te guiamos paso a paso.</p><h4>1. Define tu objetivo</h4><p><strong>¿Quieres ahorrar en la factura?</strong> → Inversor híbrido (HESP). Te permite autoconsumo con batería opcional.<br><strong>¿Vives sin acceso a red eléctrica?</strong> → Inversor off-grid (ASP). Sistema 100% autónomo.<br><strong>¿Solo quieres reducir consumo diurno?</strong> → Inversor grid-tie (inyección a red). Más económico pero sin respaldo.</p><h4>2. Calcula la potencia</h4><p>Revisa tu factura eléctrica. Identifica tu consumo diario promedio en kWh. Por ejemplo, 15 kWh/día requieren aproximadamente 3 kW de paneles. Multiplica por 1.3 para el inversor: necesitas uno de al menos 4 kW.</p><h4>3. ¿Monofásico o trifásico?</h4><p>Para viviendas unifamiliares, un inversor monofásico de 220V es suficiente. Solo necesitas trifásico (400V) si tienes equipos industriales como bombas de calor grandes o talleres.</p><h4>4. Compatibilidad con baterías</h4><p>Asegúrate de que el inversor sea compatible con baterías LiFePO4 de 48V (el estándar actual). Todos los inversores SRNE HESP y ASP son nativamente compatibles con las baterías EOS.</p><h4>Resumen rápido</h4><ul><li>Casa pequeña (consumo <300 kWh/mes): HESP 4.2kW + EOS 5.12kWh</li><li>Casa mediana (300-600 kWh/mes): HESP 6kW + EOS 10.24kWh</li><li>Casa grande (>600 kWh/mes): HESP 8kW + EOS 15.36kWh</li><li>Sin red eléctrica: ASP 5-8kW + EOS 10-30kWh</li></ul>",
                    image_url=IMG["art_blog1"], type="blog", is_published=True, is_featured=True),
            Article(id=3, title="Baterías LiFePO4 vs plomo-ácido: la decisión que define tu sistema solar",
                    slug="baterias-lifepo4-vs-plomo-acido",
                    summary="Comparativa técnica y económica de las dos tecnologías de baterías solares. Analizamos ciclos de vida, costo real a 10 años, seguridad, mantenimiento y rendimiento con datos de laboratorio y experiencia de campo.",
                    content="<p>La batería es el corazón de cualquier sistema solar con almacenamiento. Elegir entre litio y plomo-ácido define el rendimiento y la rentabilidad de tu inversión.</p><h4>Comparativa técnica</h4><table style='width:100%; border-collapse: collapse;'><tr style='background:#f8fafc;'><th style='padding:8px; text-align:left;'>Parámetro</th><th style='padding:8px; text-align:left;'>LiFePO4 (SRNE EOS)</th><th style='padding:8px; text-align:left;'>Plomo-ácido AGM</th></tr><tr><td style='padding:8px;'>Ciclos de vida (80% DOD)</td><td style='padding:8px;'>≥6,000</td><td style='padding:8px;'>400-600</td></tr><tr style='background:#f8fafc;'><td style='padding:8px;'>Profundidad de descarga útil</td><td style='padding:8px;'>80-90%</td><td style='padding:8px;'>50% (recomendado)</td></tr><tr><td style='padding:8px;'>Vida útil real</td><td style='padding:8px;'>10-15 años</td><td style='padding:8px;'>2-4 años</td></tr><tr style='background:#f8fafc;'><td style='padding:8px;'>Peso por kWh útil</td><td style='padding:8px;'>12 kg</td><td style='padding:8px;'>35 kg</td></tr><tr><td style='padding:8px;'>Eficiencia de carga/descarga</td><td style='padding:8px;'>98%</td><td style='padding:8px;'>80-85%</td></tr><tr style='background:#f8fafc;'><td style='padding:8px;'>Mantenimiento</td><td style='padding:8px;'>Cero</td><td style='padding:8px;'>Nivel de agua / ventilación</td></tr><tr><td style='padding:8px;'>Emisión de gases</td><td style='padding:8px;'>Ninguna</td><td style='padding:8px;'>Hidrógeno (requiere ventilación)</td></tr></table><h4>El costo real</h4><p>Una batería de plomo-ácido cuesta la mitad que una LiFePO4... pero dura un cuarto del tiempo y solo puedes usar la mitad de su capacidad. En un horizonte de 10 años necesitarás comprar 3-4 baterías de plomo-ácido frente a una sola de litio. El costo total de propiedad del litio es un 40% menor.</p><h4>Conclusión</h4><p>Para cualquier sistema solar residencial moderno, las baterías LiFePO4 como las SRNE EOS son la única opción con sentido económico y técnico. El plomo-ácido solo tiene cabida en aplicaciones de muy bajo presupuesto inicial o donde el espacio y el peso no son limitantes.</p>",
                    image_url=IMG["art_blog2"], type="blog", is_published=True, is_featured=False),
            Article(id=4, title="Caso de éxito: hotel en Costa Rica reduce su factura eléctrica en 85% con SRNE",
                    slug="caso-exito-hotel-costa-rica",
                    summary="El Hotel Verde Mar, un eco-resort de 24 habitaciones en Guanacaste, Costa Rica, instaló un sistema solar de 30kW con baterías EOS y ahorra más de $5,200 USD mensuales en electricidad.",
                    content="<p>El <strong>Hotel Verde Mar</strong>, ubicado en Playa Tamarindo (Guanacaste, Costa Rica), es un eco-resort boutique que recibe 5,000 huéspedes al año. Su consumo eléctrico —dominado por aire acondicionado, climatización de piscina y cocina profesional— alcanzaba los 4,800 kWh/mes con facturas de hasta <strong>$6,200 USD</strong>.</p><h4>La solución SRNE</h4><p>Tras un estudio de carga de 30 días, instalamos:</p><ul><li>3 inversores SRNE HESP 8kW V3 en paralelo (24kW nominales)</li><li>72 paneles solares Longi de 550W (39.6 kWp)</li><li>4 baterías SRNE EOS 10.24kWh (40.96 kWh de almacenamiento)</li><li>Plataforma SRNE Cloud Enterprise para monitoreo multi-sede</li></ul><h4>Resultados a los 12 meses</h4><ul><li><strong>Factura eléctrica:</strong> de $6,200 a $930 USD/mes (reducción del 85%)</li><li><strong>Retorno de inversión:</strong> 2.4 años (inversión inicial: $42,000 USD)</li><li><strong>CO₂ evitado:</strong> 38 toneladas/año (equivalente a plantar 600 árboles)</li><li><strong>Imagen de marca:</strong> certificación \"Eco-Resort 5 Estrellas\" incrementó las reservas un 22%</li></ul><h4>Testimonio</h4><p>\"La instalación con SRNE fue impecable. En solo 5 días teníamos el sistema funcionando. Nuestros huéspedes valoran muchísimo que seamos 100% solares. Además, el ahorro nos ha permitido contratar 3 empleados más.\" — <em>Andrea Martínez, Directora General del Hotel Verde Mar</em></p>",
                    image_url=IMG["art_case"], type="case", is_published=True, is_featured=True),
            Article(id=5, title="Mantenimiento de inversores solares: 7 pasos para alargar su vida útil 15+ años",
                    slug="mantenimiento-inversores-solares",
                    summary="Guía práctica de mantenimiento preventivo para inversores solares residenciales. Recomendaciones del equipo de ingeniería de SRNE para maximizar rendimiento y detectar fallos antes de que ocurran.",
                    content="<p>Un inversor solar SRNE bien mantenido puede funcionar durante más de 15 años sin degradación significativa. Estos 7 pasos de mantenimiento preventivo —recomendados por nuestro equipo de ingeniería— te ayudarán a conseguirlo.</p><h4>1. Limpieza trimestral del disipador</h4><p>El polvo acumulado en los disipadores de calor reduce la refrigeración y puede disparar alarmas de temperatura. Usa aire comprimido (máx. 4 bar) o un paño seco de microfibra. Nunca uses agua ni productos de limpieza.</p><h4>2. Revisión semestral de conexiones</h4><p>Verifica el par de apriete de todos los bornes de batería, entrada PV y salida AC. Una conexión floja genera resistencia eléctrica, calor y pérdida de eficiencia. Consulta la tabla de pares en el manual de tu equipo.</p><h4>3. Inspección visual del cableado</h4><p>Busca signos de decoloración por calor en los aislantes, grietas por UV en cables exteriores o mordeduras de roedores. Reemplaza inmediatamente cualquier cable dañado. Usa siempre cable solar certificado TÜV.</p><h4>4. Actualización de firmware</h4><p>Los inversores SRNE reciben 3-4 actualizaciones de firmware al año con mejoras de rendimiento y nuevos protocolos de batería. Mantén tu inversor actualizado vía SRNE Cloud o USB.</p><h4>5. Revisión del sistema de ventilación</h4><p>Asegura 30 cm de espacio libre alrededor del inversor. Las rejillas de ventilación nunca deben estar obstruidas. En climas >35°C, valora añadir un extractor en el cuarto de equipos.</p><h4>6. Prueba anual del sistema de respaldo</h4><p>Simula un corte de red para verificar que el inversor conmuta a modo batería en <10 ms y que las baterías mantienen la carga de la casa durante el tiempo esperado.</p><h4>7. Limpieza de paneles solares</h4><p>Aunque no es parte del inversor, los paneles sucios reducen la generación hasta un 25%. Límpialos cada 3-6 meses con agua desmineralizada y esponja suave. Nunca uses jabón ni estropajo.</p>",
                    image_url=IMG["art_maint"], type="blog", is_published=True, is_featured=False),
            Article(id=6, title="SRNE alcanza las 100,000 instalaciones residenciales en Latinoamérica",
                    slug="srne-100000-instalaciones-latam",
                    summary="SRNE celebra un hito histórico: más de 100,000 sistemas solares instalados en residencias de América Latina, equivalentes a 450MW de potencia instalada y 540,000 toneladas de CO₂ evitadas al año.",
                    content="<p>SRNE Solar anunció hoy que ha superado la marca de <strong>100,000 instalaciones residenciales</strong> en América Latina, consolidándose como uno de los fabricantes de inversores y baterías de mayor crecimiento en la región.</p><h4>Cifras clave</h4><ul><li><strong>100,000+</strong> hogares con energía solar SRNE</li><li><strong>450 MW</strong> de potencia total instalada</li><li><strong>540,000 toneladas</strong> de CO₂ evitadas al año</li><li><strong>350</strong> distribuidores e instaladores certificados en 18 países</li><li><strong>6</strong> centros de servicio técnico regionales (México, Colombia, Perú, Chile, Brasil, Costa Rica)</li></ul><h4>Los mercados líderes</h4><p>México encabeza la lista con 38,000 instalaciones, seguido de Colombia (22,000), Chile (15,000), Perú (10,000) y Brasil (8,000). El crecimiento interanual en 2025-2026 fue del 67%, impulsado por la caída del 40% en el precio de paneles solares y las nuevas regulaciones de generación distribuida.</p><h4>Próximos pasos</h4><p>SRNE planea inaugurar en 2027 una planta de ensamblaje en Querétaro (México) con capacidad de 500,000 inversores/año, creando 800 empleos directos y reduciendo los tiempos de entrega a 48 horas en todo el país.</p>",
                    image_url=IMG["art_news1"], type="news", is_published=True, is_featured=True),
        ]
        db.add_all(articles)
        db.commit()

        # ══════════════════════════════════════════
        #  BANNERS
        # ══════════════════════════════════════════
        banners = [
            Banner(id=1, title="Energía Solar | Inteligente",
                   title_en="Intelligent | Solar Energy",
                   subtitle="Inversores híbridos SRNE HESP V3 con eficiencia 97.8%. Gestión inteligente de energía solar, batería y red eléctrica. Control total desde tu smartphone.",
                   subtitle_en="SRNE HESP V3 hybrid inverters with 97.8% efficiency. Smart energy management for solar, battery and grid. Full control from your smartphone.",
                   image_url=IMG["banner_hero1"], link_url="/productos?cat=1", order=1),
            Banner(id=2, title="Almacenamiento | Sin Límites",
                   title_en="Unlimited | Storage",
                   subtitle="Baterías LiFePO4 SRNE EOS: 5.12kWh a 15.36kWh. Hasta 60kWh en paralelo. Más de 6,000 ciclos de vida. Independencia energética 24/7.",
                   subtitle_en="SRNE EOS LiFePO4 batteries: 5.12kWh to 15.36kWh. Up to 60kWh in parallel. 6,000+ life cycles. Energy independence 24/7.",
                   image_url=IMG["banner_hero2"], link_url="/productos?cat=3", order=2),
            Banner(id=3, title="Soluciones | Off-Grid Completas",
                   title_en="Complete | Off-Grid Solutions",
                   subtitle="Energía solar donde no llega la red. Sistemas autónomos para viviendas rurales, cabañas, fincas y electrificación comunitaria. Diseño a medida sin costo.",
                   subtitle_en="Solar energy off the grid. Autonomous systems for rural homes, cabins, farms and community electrification. Free custom design.",
                   image_url=IMG["banner_hero3"], link_url="/soluciones/3", order=3),
        ]
        db.add_all(banners)
        db.commit()

        print("✓ Base de datos poblada exitosamente con datos reales de SRNE.")
        print(f"  {len(categories)} categorías  |  {len(products)} productos  |  {len(solutions)} soluciones")
        print(f"  {len(articles)} artículos  |  {len(banners)} banners")
        print()
        print("  Admin:   admin / admin123")
        print("  Editor:  editor / editor123")

    except Exception as e:
        print(f"✗ Error: {e}")
        db.rollback()
        raise
    finally:
        db.close()


if __name__ == "__main__":
    seed()
