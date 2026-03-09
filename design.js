import React, { useState, useEffect, useContext } from "react";
import Layout from "../components/Layout";
import { User, Users, Share2 } from 'lucide-react';
import { X, ChevronDown, Check } from 'lucide-react';
import { ArrowRight, ChevronLeft, CheckCircle2 } from 'lucide-react';
import { Calculator } from 'lucide-react';
import { CreditCard, MonitorSmartphone } from 'lucide-react';

// import Logo from "../assets/jeicy.png";
import { auth, updateProfile } from "../firebase-config";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

import { useSelector } from "react-redux";
import { FaUser, FaUserEdit, FaUsers } from "react-icons/fa";
import Alert from "../components/Alert";
import {
  getFirestore,
  doc,
  updateDoc,
  addDoc,
  query,
  setDoc,
  collection,
  where,
  getDocs,
  deleteDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase-config";

import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { IoMdClose } from "react-icons/io";
import * as XLSX from "xlsx";
import { IoCardOutline, IoDesktopOutline, IoDocumentTextOutline, IoFunnelOutline, IoGitNetworkOutline, IoSearchOutline } from "react-icons/io5";
import Tabs from "../components/Tabs";
import { FiDownload, FiPlus } from "react-icons/fi";

// import { HiOutlinePuzzlePiece } from "react-icons/hi2";
// import { SiWompi } from "react-icons/si";
const LoadingSplash = () => {
  return (
    <div style={splashStyle}>
      <p className="text-2xl">Guardando Cambios.......</p>
    </div>
  );
};

const splashStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  backgroundColor: "rgba(0, 0, 0, 0.8)", // Fondo semi-transparente
  color: "white",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1000, // Asegura que esté por encima de otros elementos
};







const PaymentIntegrations = ({ identificador }) => {
  // ... (Toda tu lógica de estado y handleGuardar se mantiene igual)
  const [integracionSeleccionada, setIntegracionSeleccionada] = useState(null);

  const [form, setForm] = useState({
    publicKey: "",
    secretKey: "",
    environment: "test",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleGuardar = async () => {
    // ... tu lógica de firebase original ...
  };

  return (
    <div className="animate-in fade-in duration-500">
      
      {/* 🔹 VISTA 1: GRID DE INTEGRACIONES */}
      {!integracionSeleccionada && (
        <div className="bg-white rounded-[32px] shadow-sm border border-gray-50 p-8 lg:p-10">
          <div className="mb-10 pb-8 border-b border-gray-50">
            <h1 className="text-3xl font-extrabold text-jeicy-midnight tracking-tight">
              Métodos de Pago
            </h1>
            <p className="text-slate-500 font-medium mt-1">
              Conecta pasarelas de pago para cobrar a tus clientes fácilmente.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
            
            {/* Tarjeta de Integración: Wompi */}
            <button
              onClick={() => setIntegracionSeleccionada("wompi")}
              className="group flex flex-col bg-white rounded-[24px] border border-gray-100 overflow-hidden text-left transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:-translate-y-1 hover:border-jeicy-blue/30 active:scale-[0.98]"
            >
              {/* Header de la Tarjeta */}
              <div className="h-36 bg-[#F9FAFB] flex items-center justify-center relative p-6 border-b border-gray-50 overflow-hidden">
                <img
                  src="https://firebasestorage.googleapis.com/v0/b/jeicydelivery.appspot.com/o/Wompi_LogoSecundario.jpg?alt=media&token=aca94f4b-f2cc-4ef6-be16-ef01e8bbd016"
                  alt="Wompi"
                  className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 right-4 text-[10px] font-extrabold tracking-widest bg-white border border-gray-100 text-slate-500 px-3 py-1.5 rounded-full uppercase shadow-sm">
                  Pagos
                </span>
              </div>

              {/* Body de la Tarjeta */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-jeicy-midnight">
                  Wompi (Bancolombia)
                </h3>
                <p className="text-sm font-medium text-slate-500 mt-1 line-clamp-2">
                  Crea links de pago al instante y procesa tarjetas de crédito, PSE y Nequi.
                </p>

                <div className="mt-6 flex items-center text-sm font-bold text-slate-400 group-hover:text-jeicy-action transition-colors">
                  <span>Configurar ahora</span>
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </button>

            {/* Placeholder para futuras integraciones */}
            <div className="flex flex-col items-center justify-center bg-[#F9FAFB] border-2 border-dashed border-gray-200 rounded-[24px] p-6 text-center min-h-[250px]">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-slate-300 mb-4">
                <span className="text-2xl">+</span>
              </div>
              <p className="text-sm font-bold text-slate-400">Más pasarelas</p>
              <p className="text-xs font-medium text-slate-400 mt-1">Próximamente</p>
            </div>

          </div>
        </div>
      )}

      {/* 🔹 VISTA 2: FORMULARIO DE CONFIGURACIÓN */}
      {integracionSeleccionada === "wompi" && (
        <div className="max-w-2xl bg-white rounded-[32px] shadow-sm border border-gray-50 p-8 lg:p-10">
          
          <button 
            onClick={() => setIntegracionSeleccionada(null)}
            className="flex items-center text-sm font-bold text-slate-400 hover:text-jeicy-action transition-colors mb-8 group"
          >
            <ChevronLeft size={16} className="mr-1 group-hover:-translate-x-1 transition-transform" />
            Volver a integraciones
          </button>

          <div className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-50">
            <div className="w-16 h-16 bg-[#F9FAFB] rounded-2xl border border-gray-100 p-2 flex items-center justify-center shrink-0">
               <img
                  src="https://firebasestorage.googleapis.com/v0/b/jeicydelivery.appspot.com/o/Wompi_LogoSecundario.jpg?alt=media&token=aca94f4b-f2cc-4ef6-be16-ef01e8bbd016"
                  alt="Wompi"
                  className="w-full h-full object-contain mix-blend-multiply"
                />
            </div>
            <div>
              <h3 className="text-2xl font-extrabold text-jeicy-midnight tracking-tight">
                Configurar Wompi
              </h3>
              <p className="text-sm font-medium text-slate-500 mt-1">
                Ingresa tus credenciales para habilitar los pagos.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            
            {/* Input: Public Key */}
            <div className="space-y-2">
              <label className="text-[10px] font-extrabold text-slate-400 tracking-widest ml-1 uppercase">
                Llave Pública (Public Key)
              </label>
              <input
                type="text"
                name="publicKey"
                value={form.publicKey}
                onChange={handleChange}
                placeholder="pub_test_..."
                className="w-full px-5 py-4 bg-[#F9FAFB] border border-transparent focus:border-jeicy-blue focus:bg-white rounded-[16px] text-jeicy-midnight font-semibold outline-none transition-all duration-300 placeholder:text-slate-300"
              />
            </div>

            {/* Input: Secret Key */}
            <div className="space-y-2">
              <label className="text-[10px] font-extrabold text-slate-400 tracking-widest ml-1 uppercase">
                Llave Privada (Secret Key)
              </label>
              <input
                type="password" /* Cambiado a password por seguridad, puedes volver a text si lo necesitas */
                name="secretKey"
                value={form.secretKey}
                onChange={handleChange}
                placeholder="prv_test_..."
                className="w-full px-5 py-4 bg-[#F9FAFB] border border-transparent focus:border-jeicy-blue focus:bg-white rounded-[16px] text-jeicy-midnight font-semibold outline-none transition-all duration-300 placeholder:text-slate-300"
              />
            </div>

            {/* Select: Environment */}
            <div className="space-y-2">
              <label className="text-[10px] font-extrabold text-slate-400 tracking-widest ml-1 uppercase">
                Entorno de Ejecución
              </label>
              <div className="relative">
                <select
                  name="environment"
                  value={form.environment}
                  onChange={handleChange}
                  className="w-full px-5 py-4 bg-[#F9FAFB] border border-transparent focus:border-jeicy-blue focus:bg-white rounded-[16px] text-jeicy-midnight font-semibold outline-none appearance-none transition-all duration-300 cursor-pointer"
                >
                  <option value="test">Modo Pruebas (Sandbox)</option>
                  <option value="production">Modo Producción (Live)</option>
                </select>
                <div className="absolute inset-y-0 right-5 flex items-center pointer-events-none text-slate-400">
                  <ChevronDown size={18} />
                </div>
              </div>
            </div>

            {/* Botones de Acción */}
            <div className="flex flex-col sm:flex-row gap-3 pt-6 mt-4 border-t border-gray-50">
              <button
                onClick={handleGuardar}
                className="flex-1 flex justify-center items-center gap-2 bg-jeicy-action hover:bg-[#0D6B79] text-white px-6 py-4 rounded-[16px] font-extrabold hover:shadow-lg hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300"
              >
                <CheckCircle2 size={18} />
                Guardar Integración
              </button>

              <button
                onClick={() => setIntegracionSeleccionada(null)}
                className="sm:w-auto px-8 py-4 bg-[#F9FAFB] hover:bg-gray-100 text-slate-600 rounded-[16px] font-bold transition-all duration-300 active:scale-95"
              >
                Cancelar
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};










const PosSystems = () => {
  const [posSeleccionado, setPosSeleccionado] = useState(null);

  const [form, setForm] = useState({
    apiKey: "",
    comercioId: "",
    modo: "sandbox",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleGuardar = () => {
    console.log("Sistema POS configurado:", form);
    // Aquí puedes enviar al backend
  };

  return (
    <div className="animate-in fade-in duration-500">
      
      {/* 🔹 VISTA 1: LISTA DE SISTEMAS POS */}
      {!posSeleccionado && (
        <div className="bg-white rounded-[32px] shadow-sm border border-gray-50 p-8 lg:p-10 mt-6">
          <div className="mb-10 pb-8 border-b border-gray-50">
            <h1 className="text-3xl font-extrabold text-jeicy-midnight tracking-tight">
              Sistemas de Venta
            </h1>
            <p className="text-slate-500 font-medium mt-1">
              Sincroniza tus datáfonos y terminales físicas con la plataforma.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
            
            {/* 🔹 TARJETA: DATÁFONO */}
            <button
              onClick={() => setPosSeleccionado("datafono")}
              className="group flex flex-col bg-white rounded-[24px] border border-gray-100 overflow-hidden text-left transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:-translate-y-1 hover:border-jeicy-blue/30 active:scale-[0.98]"
            >
              {/* Header de la Tarjeta */}
              <div className="h-36 bg-[#F9FAFB] flex items-center justify-center relative p-6 border-b border-gray-50">
                <div className="w-16 h-16 bg-white rounded-[20px] shadow-sm flex items-center justify-center text-jeicy-action group-hover:scale-110 group-hover:bg-jeicy-action group-hover:text-white transition-all duration-500">
                  <Calculator size={32} />
                </div>
                <span className="absolute top-4 right-4 text-[10px] font-extrabold tracking-widest bg-white border border-gray-100 text-slate-500 px-3 py-1.5 rounded-full uppercase shadow-sm">
                  Hardware
                </span>
              </div>

              {/* Body de la Tarjeta */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-jeicy-midnight">
                  Terminal POS Físico
                </h3>
                <p className="text-sm font-medium text-slate-500 mt-1 line-clamp-2">
                  Conecta y gestiona transacciones desde tu datáfono en tiempo real.
                </p>

                <div className="mt-6 flex items-center text-sm font-bold text-slate-400 group-hover:text-jeicy-action transition-colors">
                  <span>Configurar dispositivo</span>
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </button>

            {/* Placeholder para futuras conexiones */}
            <div className="flex flex-col items-center justify-center bg-[#F9FAFB] border-2 border-dashed border-gray-200 rounded-[24px] p-6 text-center min-h-[250px]">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-slate-300 mb-4">
                <span className="text-2xl">+</span>
              </div>
              <p className="text-sm font-bold text-slate-400">Añadir Dispositivo</p>
              <p className="text-xs font-medium text-slate-400 mt-1">Soporte muy pronto</p>
            </div>

          </div>
        </div>
      )}

      {/* 🔹 VISTA 2: FORMULARIO DE CONFIGURACIÓN */}
      {posSeleccionado === "datafono" && (
        <div className="max-w-2xl bg-white rounded-[32px] shadow-sm border border-gray-50 p-8 lg:p-10 mt-6">
          
          <button 
            onClick={() => setPosSeleccionado(null)}
            className="flex items-center text-sm font-bold text-slate-400 hover:text-jeicy-action transition-colors mb-8 group"
          >
            <ChevronLeft size={16} className="mr-1 group-hover:-translate-x-1 transition-transform" />
            Volver a sistemas
          </button>

          <div className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-50">
            <div className="w-16 h-16 bg-[#F9FAFB] rounded-2xl border border-gray-100 p-2 flex items-center justify-center shrink-0 text-jeicy-action">
               <Calculator size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-extrabold text-jeicy-midnight tracking-tight">
                Configurar Terminal POS
              </h3>
              <p className="text-sm font-medium text-slate-500 mt-1">
                Vincula tu datáfono ingresando las credenciales de tu proveedor.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            
            {/* Input: API Key */}
            <div className="space-y-2">
              <label className="text-[10px] font-extrabold text-slate-400 tracking-widest ml-1 uppercase">
                Llave de API (API Key)
              </label>
              <input
                type="text"
                name="apiKey"
                value={form.apiKey}
                onChange={handleChange}
                placeholder="Ej: api_pos_..."
                className="w-full px-5 py-4 bg-[#F9FAFB] border border-transparent focus:border-jeicy-blue focus:bg-white rounded-[16px] text-jeicy-midnight font-semibold outline-none transition-all duration-300 placeholder:text-slate-300"
              />
            </div>

            {/* Input: Comercio ID */}
            <div className="space-y-2">
              <label className="text-[10px] font-extrabold text-slate-400 tracking-widest ml-1 uppercase">
                Identificador del Comercio (ID)
              </label>
              <input
                type="text"
                name="comercioId"
                value={form.comercioId}
                onChange={handleChange}
                placeholder="Ingresa tu ID de comercio"
                className="w-full px-5 py-4 bg-[#F9FAFB] border border-transparent focus:border-jeicy-blue focus:bg-white rounded-[16px] text-jeicy-midnight font-semibold outline-none transition-all duration-300 placeholder:text-slate-300"
              />
            </div>

            {/* Select: Modo */}
            <div className="space-y-2">
              <label className="text-[10px] font-extrabold text-slate-400 tracking-widest ml-1 uppercase">
                Modo de Operación
              </label>
              <div className="relative">
                <select
                  name="modo"
                  value={form.modo}
                  onChange={handleChange}
                  className="w-full px-5 py-4 bg-[#F9FAFB] border border-transparent focus:border-jeicy-blue focus:bg-white rounded-[16px] text-jeicy-midnight font-semibold outline-none appearance-none transition-all duration-300 cursor-pointer"
                >
                  <option value="sandbox">Modo Pruebas (Sandbox)</option>
                  <option value="production">Modo Producción (Live)</option>
                </select>
                <div className="absolute inset-y-0 right-5 flex items-center pointer-events-none text-slate-400">
                  <ChevronDown size={18} />
                </div>
              </div>
            </div>

            {/* Botones de Acción */}
            <div className="flex flex-col sm:flex-row gap-3 pt-6 mt-4 border-t border-gray-50">
              <button
                onClick={handleGuardar}
                className="flex-1 flex justify-center items-center gap-2 bg-jeicy-action hover:bg-[#0D6B79] text-white px-6 py-4 rounded-[16px] font-extrabold hover:shadow-lg hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300"
              >
                <CheckCircle2 size={18} />
                Guardar Configuración
              </button>

              <button
                onClick={() => setPosSeleccionado(null)}
                className="sm:w-auto px-8 py-4 bg-[#F9FAFB] hover:bg-gray-100 text-slate-600 rounded-[16px] font-bold transition-all duration-300 active:scale-95"
              >
                Cancelar
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};











function PerfilUser() {
  const [users, setUsers] = useState([]);
  const {
    nombreEmpresa,
    correo,
    password,
    nombre,
    telefono,
    direccion,
    nit,
    logo,
    Rinstagram,
    Rfacebook,
    identificador,
    Rtiktok,
    uid,
    itemsPaquete,
    paquete,
    role,

  } = useSelector((state) => state.user);

  const [error, setError] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [photoURL, setPhotoURL] = useState(logo || "");
  const [editable, setEditable] = useState(false);
  const [isLoading, setisLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [showErrorAlert, setShowErrorAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const [NOMBRE, setNOMBRE] = useState("");
  const [NombreEmpresa, setNombreEmpresa] = useState("");
  const [Telefono, setTelefono] = useState("");
  const [Direccion, setDireccion] = useState("");
  const [Nit, setNit] = useState("");
  const [RTiktok, setRTiktok] = useState("");
  const [RInstagram, setRInstagram] = useState("");
  const [RFacebook, setRFacebook] = useState("");
  const [activeTab, setActiveTab] = useState("tab1");
  const [OpenModalAddUser, setOpenModalAddUser] = useState(false);
  const [nombreUsuario, setNombreUsuario] = useState("");
  const [correoUsuario, setCorreoUsuario] = useState("");
  const [contraseñaUsuario, setContraseñaUsuario] = useState("");
  const [rolUsuario, setRolUsuario] = useState("");
  const [estadoUsuario, setEstadoUsuario] = useState("");
  const [selectUser, setSelectUser] = useState(null);
  const [showEditUser, setShowEditUser] = useState(false);
  const [usuarios, setUsuarios] = useState([]);
  const [openModalDeleteUser, setOpenModalDeleteUser] = useState(false);
  const [selectUserDelete, setSelectUserDelete] = useState(null);
  const [itemsJeicy, setItemsJeicy] = useState(itemsPaquete);
  //estados para busqueda y paginacion de usuarios
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 20;
  //abrir modal añadir user
  // const [form, setForm] = useState({
  //   secretKey: "",
  //   publicKey: "",
  //   environment: "test",
  // });

  // const handleChange = (e) => {
  //   setForm({ ...form, [e.target.name]: e.target.value });
  // };


  const handleOpenModalUser = () => {
    setOpenModalAddUser(true);
  };
  const handleCheckboxChange = (nombre) => {
    setItemsJeicy((prev) =>
      prev.includes(nombre)
        ? prev.filter((item) => item !== nombre)
        : [...prev, nombre]
    );
  };

  const handleEditClick = (
    nombre,
    nombreEmpresa,
    telefono,
    direccion,
    nit,
    Rinstagram,
    Rtiktok,
    Rfacebook
  ) => {
    setEditable(!editable);
    setNOMBRE(nombre);
    setNombreEmpresa(nombreEmpresa);
    setTelefono(telefono);
    setDireccion(direccion);
    setNit(nit);
    setRInstagram(Rinstagram);
    setRTiktok(Rtiktok);
    setRFacebook(Rfacebook);
  };

  const handleCancelClick = () => {
    setEditable(false);
  };

  //subir img de perfil
  const handleImageChange = async (value) => {
    const file = value.target.files[0];
    if (!file) return;

    const storage = getStorage();
    const db = getFirestore();
    const user = auth.currentUser;

    if (!user) {
      setError("No user is signed in");
      return;
    }

    const storageRef = ref(storage, `profileImages/${user.uid}`);
    setIsUploading(true);

    try {
      // Subir el archivo a Firebase Storage
      await uploadBytes(storageRef, file);

      // Obtener la URL de la imagen subida
      const newPhotoURL = await getDownloadURL(storageRef);

      // Actualizar el perfil del usuario en Firebase Auth
      await updateProfile(user, { photoURL: newPhotoURL });

      // Actualizar el campo 'logo' en la base de datos Firestore
      const userDocRef = doc(db, "usuarios", user.uid); // Suponiendo que tienes una colección 'users'
      await updateDoc(userDocRef, { logo: newPhotoURL });

      // Actualizar el estado local para mostrar la nueva imagen
      setPhotoURL(newPhotoURL);
    } catch (err) {
      setError(err.message);
      console.error("Error updating profile photo and database:", err);
    } finally {
      setIsUploading(false);
    }
  };

  //guarda datos actualziados
  const handleSaveClick = async () => {
    if (editable) {
      setisLoading(true);
      try {
        const db = getFirestore();
        const user = auth.currentUser;

        if (user) {
          const userDocRef = doc(db, "usuarios", user.uid);
          await updateDoc(userDocRef, {
            nombre: NOMBRE,
            telefono: Telefono,
            direccion: Direccion,
            nombreEmpresa: NombreEmpresa,
            nit: Nit,
            Rtiktok: RTiktok,
            Rfacebook: RFacebook,
            Rinstagram: RInstagram,
          });
        }
      } catch (err) {
        setError(err.message);
        console.error("Error updating user information:", err);
      }
    }
    setisLoading(false);
    setEditable(false);
    setShowAlert(true);
    setAlertMessage("Información Actualizada Con exito");
  };

  //seleccionar estado usuario
  const HandleSelectEstado = (e) => {
    setEstadoUsuario(e.target.value);
  };

  //formatear fecha
  const fechaFormateada = new Date().toLocaleString("es-CO", {
    day: "numeric",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  //Obtener Usuarios
  const obtenerUsuarios = async () => {
    try {
      // Buscar el usuario principal por su identificador
      const userQuery = query(
        collection(db, "usuarios"),
        where("identificador", "==", identificador)
      );
  
      const querySnapshot = await getDocs(userQuery);
      let uidUser = "";
  
      querySnapshot.forEach((doc) => {
        uidUser = doc.id;
      });
  
      if (!uidUser) {
        console.error("Usuario no encontrado");
        return;
      }
  
      // Obtener todos los subusuarios cuyo uidUsuarioPrincipal sea el uid del usuario principal
      const subUsuariosQuery = query(
        collection(db, "usuarios"),
        where("uid", "==", uidUser)
      );
  
      const subUsuariosSnapshot = await getDocs(subUsuariosQuery);
  
      const usuariosObtenidos = subUsuariosSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
  
      setUsuarios(usuariosObtenidos);
    } catch (error) {
      console.error("Error obteniendo los usuarios:", error.message);
    }
  };
  

  // Llamar obtenerUsuarios cuando cambie el identificador
  useEffect(() => {
    obtenerUsuarios();
  }, [identificador]);

  //filtrar por busqueda los usuarios
  const filteredUsers = usuarios.filter(
    (user) =>
      user.nombre.toLowerCase().includes(search.toLowerCase()) ||
      user.correo.toLowerCase().includes(search.toLowerCase())
  );

  // Paginación
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);

  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
  const formData = {
    nombre: nombreUsuario,
    correo: correoUsuario,
    rolUsuario: rolUsuario,
    estado: estadoUsuario,
    fechaCreacion: fechaFormateada,
    uid: uid,
    paquete:paquete,
    itemsPaquete: itemsJeicy,
  };
  //añadir nuevo usuario
  const handleNewUsuario = async (e, formData,identificador) => {
    e.preventDefault();
    try {
      const response = await fetch(
        `https://app-tc4otu3rdq-uc.a.run.app/createSubusers/${identificador}`,
        {
          headers :{ "Content-Type": "application/json" },
          method: "POST",
          body: JSON.stringify({ 
            correo: formData.correo,
            contrasena: contraseñaUsuario,
            ...formData,
          }),
        }
      );
      console.log(response);
      obtenerUsuarios();
      setOpenModalAddUser(false);
      setNombreUsuario("");
      setContraseñaUsuario("");
      setCorreoUsuario("");
      setEstadoUsuario("");
      setRolUsuario("");
      setItemsJeicy(itemsPaquete);
    } catch (error) {
      console.error("Error registrando el usuario:", error.message);
    }
  };

  //abrirModaleditarUsuario
  const handleOpenEditUser = (usuario) => {
    setShowEditUser(true);
    setOpenModalAddUser(true);
    setNombreUsuario(usuario.nombre);
    setContraseñaUsuario(usuario.contrasena);
    setCorreoUsuario(usuario.correo);
    setEstadoUsuario(usuario.estado);
    setRolUsuario(usuario.rolUsuario);
    setItemsJeicy(usuario.itemsPaquete);
    setSelectUser(usuario.id);
  };
console.log(itemsPaquete)
  //editar Usuario
  const handleEditUsuario = async (e) => {
    e.preventDefault();

    try {
      const userQuery = query(
        collection(db, "usuarios"),
        where("identificador", "==", identificador)
      );

      const querySnapshot = await getDocs(userQuery);
      let uidUser = "";
      querySnapshot.forEach((doc) => {
        uidUser = doc.id;
      });

      if (!uidUser) {
        console.error("Usuario no encontrado");
        return;
      }

      if (!selectUser) {
        console.error("ID de usuario no seleccionado");
        return;
      }

      // Construir los datos actualizados
      const datosActualizados = {
        nombre: nombreUsuario,
        contrasena: contraseñaUsuario,
        correo: correoUsuario,
        estado: estadoUsuario,
        rolUsuario: rolUsuario,
        itemsPaquete: itemsJeicy,
      };

      const usuarioRef = doc(
        db,
        "usuarios",
        selectUser
      );

      console.log(selectUser)
      await updateDoc(usuarioRef, datosActualizados);

      obtenerUsuarios();
      setOpenModalAddUser(false);
      setShowEditUser(false);
      setNombreUsuario("");
      setContraseñaUsuario("");
      setCorreoUsuario("");
      setEstadoUsuario("");
      setRolUsuario("");
      setItemsJeicy(itemsPaquete);
    } catch (error) {
      console.error("Error editando el usuario:", error.message);
    }
  };

  //abrir modal para eliminar usuario
  const HandleOpenModalDelete = (usuario) => {
    setOpenModalDeleteUser(true);
    setSelectUserDelete(usuario);
  };

  //eliminar un usuario
  const handleDeleteUsuario = async (selectUserDelete) => {
    console.log(selectUserDelete)
    try {
      const userQuery = query(
        collection(db, "usuarios"),
        where("identificador", "==", identificador)
      );

      const querySnapshot = await getDocs(userQuery);
      let uidUser = "";
      querySnapshot.forEach((doc) => {
        uidUser = doc.id;
      });

      if (!uidUser) {
        console.error("Usuario no encontrado");
        return;
      }

      const usuarioRef = doc(
        db,
        "usuarios",
        selectUserDelete.id,
       
      );
      await deleteDoc(usuarioRef);

      obtenerUsuarios(); // Recargar la lista de usuarios
      setSelectUserDelete(null);
      setOpenModalDeleteUser(false);
    } catch (error) {
      console.error("Error eliminando el usuario:", error.message);
    }
  };
  const exportarUsuariosAExcel = (usuarios) => {
  // 1. Crear hoja de cálculo
  const worksheet = XLSX.utils.json_to_sheet(usuarios);

  // 2. Crear libro
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Usuarios");

  // 3. Escribir en un buffer tipo array
  const excelBuffer = XLSX.write(workbook, {
    bookType: "xlsx",
    type: "array",
  });

  // 4. Crear Blob desde el buffer
  const blob = new Blob([excelBuffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  // 5. Crear un enlace de descarga y simular click
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "usuarios.xlsx";
  document.body.appendChild(link);
  link.click();

  // 6. Limpiar
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};


 const tabsConfig = [
  {
    id: 1,
    label: "Pasarelas de Pago",
    icon: CreditCard,
    content: (
      <PaymentIntegrations identificador={identificador} />
    ),
    condition: true,
  },
  {
    id: 2,
    label: "Sistemas POS", // Corregido de "Post" a "POS"
    icon: MonitorSmartphone,
    content: (
      <PosSystems />
    ),
    condition: true,
  },
];


  return (
    <Layout>
      {showAlert && (
        <Alert message={alertMessage} onClose={() => setShowAlert(false)} />
      )}

      {showErrorAlert && (
        <Alert
          message={alertMessage}
          type="error"
          onClose={() => setShowErrorAlert(false)}
        />
      )}

      {isLoading && <LoadingSplash />}

      {OpenModalAddUser && (
        <div
          className="fixed top-0 right-0 w-full h-full bg-black bg-opacity-30 z-[900]"
          onClick={() => {
            setOpenModalAddUser(false);
            setShowEditUser(false);
            setNombreUsuario("");
            setContraseñaUsuario("");
            setCorreoUsuario("");
            setEstadoUsuario("");
            setRolUsuario("");
            setItemsJeicy(itemsPaquete);
          }} // Cierra el sidebar si se hace clic en el fondo
        ></div>
      )}








      {/* MODAL DE AGREGAR UN NUEVO USUARIO */}
<div 
  className={`fixed inset-0 bg-jeicy-midnight/30 backdrop-blur-sm z-[890] transition-opacity duration-300 ${
    OpenModalAddUser ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
  }`}
  onClick={() => {
    setOpenModalAddUser(false);
    setShowEditUser(false);
  }}
></div>

{/* 🔹 Contenedor del Sidebar */}
<div
  className={`fixed top-0 right-0 bg-white w-full md:w-[500px] h-full shadow-2xl z-[900] transform transition-transform duration-500 ease-[cubic-bezier(0.25,0.8,0.25,1)] flex flex-col ${
    OpenModalAddUser ? "translate-x-0" : "translate-x-full"
  }`}
>
  {/* Encabezado (Sticky) */}
  <div className="flex justify-between items-start p-8 border-b border-gray-50 bg-white z-10 shrink-0">
    <div>
      <h2 className="text-2xl font-extrabold text-jeicy-midnight tracking-tight">
        {showEditUser ? "Actualizar Usuario" : "Añadir Usuario"}
      </h2>
      <p className="text-sm font-medium text-slate-500 mt-1 leading-relaxed pr-4">
        {showEditUser
          ? "Modifica la información y accesos de este usuario."
          : "Añada sus usuarios para gestionar mejor sus operaciones."}
      </p>
    </div>
    <button
      onClick={() => {
        setOpenModalAddUser(false);
        setShowEditUser(false);
        setNombreUsuario("");
        setContraseñaUsuario("");
        setCorreoUsuario("");
        setEstadoUsuario("");
        setRolUsuario("");
        setItemsJeicy(itemsPaquete);
      }}
      className="p-3 bg-[#F9FAFB] hover:bg-red-50 text-slate-400 hover:text-red-500 rounded-2xl transition-all duration-300 active:scale-95 group shrink-0"
    >
      <X size={20} className="group-hover:rotate-90 transition-transform duration-300" />
    </button>
  </div>

  {/* Cuerpo del Sidebar (Scrollable) */}
  <div className="flex-1 overflow-y-auto p-8 space-y-6 custom-scrollbar">
    
    {/* Input: Nombre */}
    <div className="space-y-2">
      <label className="text-[10px] font-extrabold text-slate-400 tracking-widest ml-1 uppercase">
        Nombre Usuario
      </label>
      <input
        type="text"
        required
        value={nombreUsuario}
        onChange={(e) => setNombreUsuario(e.target.value)}
        className="w-full px-5 py-4 bg-[#F9FAFB] border border-transparent focus:border-jeicy-blue focus:bg-white rounded-[16px] text-jeicy-midnight font-semibold outline-none transition-all duration-300 placeholder:text-slate-300 placeholder:font-medium"
      />
    </div>

    {/* Input: Correo */}
    <div className="space-y-2">
      <label className="text-[10px] font-extrabold text-slate-400 tracking-widest ml-1 uppercase">
        Correo Usuario
      </label>
      <input
        type="email"
        required
        value={correoUsuario}
        onChange={(e) => setCorreoUsuario(e.target.value)}
        className="w-full px-5 py-4 bg-[#F9FAFB] border border-transparent focus:border-jeicy-blue focus:bg-white rounded-[16px] text-jeicy-midnight font-semibold outline-none transition-all duration-300 placeholder:text-slate-300 placeholder:font-medium"
      />
    </div>

    {/* Input: Contraseña */}
    <div className="space-y-2">
      <label className="text-[10px] font-extrabold text-slate-400 tracking-widest ml-1 uppercase">
        Contraseña Usuario
      </label>
      <input
        type="text"
        required
        value={contraseñaUsuario}
        onChange={(e) => setContraseñaUsuario(e.target.value)}
        className="w-full px-5 py-4 bg-[#F9FAFB] border border-transparent focus:border-jeicy-blue focus:bg-white rounded-[16px] text-jeicy-midnight font-semibold outline-none transition-all duration-300 placeholder:text-slate-300 placeholder:font-medium"
      />
    </div>

    {/* Select: Rol */}
    <div className="space-y-2">
      <label className="text-[10px] font-extrabold text-slate-400 tracking-widest ml-1 uppercase">
        Rol Usuario
      </label>
      <div className="relative">
        <select
          value={rolUsuario}
          onChange={(e) => setRolUsuario(e.target.value)}
          className="w-full px-5 py-4 bg-[#F9FAFB] border border-transparent focus:border-jeicy-blue focus:bg-white rounded-[16px] text-jeicy-midnight font-semibold outline-none appearance-none transition-all duration-300 cursor-pointer"
        >
          <option value="" disabled className="text-slate-400">Elije un rol</option>
          <option value="subUsuario">subUsuario</option>
          <option value="Delivery">Domiciliario</option>
          <option value="Administrador">Administrador</option>
          <option value="Hoster">Hoster</option>
        </select>
        <div className="absolute inset-y-0 right-5 flex items-center pointer-events-none text-slate-400">
          <ChevronDown size={18} />
        </div>
      </div>
    </div>

    {/* Select: Estado */}
    <div className="space-y-2">
      <label className="text-[10px] font-extrabold text-slate-400 tracking-widest ml-1 uppercase">
        Estado del Usuario
      </label>
      <div className="relative">
        <select
          value={estadoUsuario}
          onChange={HandleSelectEstado}
          className="w-full px-5 py-4 bg-[#F9FAFB] border border-transparent focus:border-jeicy-blue focus:bg-white rounded-[16px] text-jeicy-midnight font-semibold outline-none appearance-none transition-all duration-300 cursor-pointer"
        >
          <option value="" disabled className="text-slate-400">Elije un estado para el usuario</option>
          <option value="Activo">Activo</option>
          <option value="Inactivo">Inactivo</option>
        </select>
        <div className="absolute inset-y-0 right-5 flex items-center pointer-events-none text-slate-400">
          <ChevronDown size={18} />
        </div>
      </div>
    </div>

    {/* Sección de Permisos / Opciones */}
    <div className="pt-6 border-t border-gray-50">
      <p className="text-[12px] font-extrabold text-jeicy-midnight tracking-widest uppercase mb-4">
        Selecciona opciones:
      </p>
      
      <div className="grid grid-cols-2 gap-3">
        {itemsPaquete.map((nombre, index) => {
          const isSelected = itemsJeicy.includes(nombre);
          return (
            <label
              key={index}
              className={`flex items-center gap-3 p-4 rounded-[16px] cursor-pointer transition-all duration-300 border ${
                isSelected
                  ? "bg-[#E6F8FB] border-jeicy-blue text-jeicy-action shadow-sm"
                  : "bg-white border-gray-100 text-slate-500 hover:border-gray-200"
              }`}
            >
              {/* Checkbox visual personalizado */}
              <div className={`w-5 h-5 rounded-[6px] border flex items-center justify-center transition-colors shrink-0 ${
                isSelected ? "bg-jeicy-action border-jeicy-action" : "bg-white border-gray-300"
              }`}>
                {isSelected && <Check size={14} className="text-white" strokeWidth={3} />}
              </div>
              
              <input
                type="checkbox"
                value={showEditUser ? itemsJeicy : nombre}
                className="hidden" // Ocultamos el checkbox nativo
                checked={isSelected}
                onChange={() => handleCheckboxChange(nombre)}
              />
              <span className={`text-sm ${isSelected ? "font-bold text-jeicy-midnight" : "font-medium"}`}>
                {nombre}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  </div>

  {/* Footer del Sidebar (Botón de Acción Flotante) */}
  <div className="p-6 border-t border-gray-50 bg-white shrink-0">
      <button 
        onClick={(e) =>
          showEditUser
            ? handleEditUsuario(e)
            : handleNewUsuario(e, formData, identificador)
        }
        className="w-full py-4 bg-jeicy-action hover:bg-[#0D6B79] text-white rounded-[16px] font-extrabold text-[15px] hover:shadow-lg hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 flex justify-center items-center gap-2"
      >
        {showEditUser ? "Actualizar Usuario" : "Añadir Usuario"}
      </button>
  </div>
</div>










  
   {/* CONTROLES DE MENUS NUEVOS*/}
  <div className="mb-8 px-4 md:px-8">
  {/* Contenedor tipo Píldora (Segmented Control) */}
  <ul className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-white border border-gray-100 rounded-[24px] shadow-sm">
    
    <li>
      <button
        onClick={() => setActiveTab("tab1")}
        className={`flex justify-center items-center gap-2 px-6 py-3 text-sm rounded-[16px] transition-all duration-300 ease-in-out ${
          activeTab === "tab1"
            ? "bg-[#F4F7F8] text-jeicy-action font-bold shadow-sm"
            : "text-slate-500 font-medium hover:text-jeicy-midnight hover:bg-gray-50"
        }`}
      >
        <User size={18} className={activeTab === "tab1" ? "text-jeicy-action" : "text-slate-400"} /> 
        Mi Perfil
      </button>
    </li>

    {role !== "subUsuario" && (
      <li>
        <button
          onClick={() => setActiveTab("tab2")}
          className={`flex justify-center items-center gap-2 px-6 py-3 text-sm rounded-[16px] transition-all duration-300 ease-in-out ${
            activeTab === "tab2"
              ? "bg-[#F4F7F8] text-jeicy-action font-bold shadow-sm"
              : "text-slate-500 font-medium hover:text-jeicy-midnight hover:bg-gray-50"
          }`}
        >
          <Users size={18} className={activeTab === "tab2" ? "text-jeicy-action" : "text-slate-400"} /> 
          Usuarios
        </button>
      </li>
    )}

    {role !== "subUsuario" && (
      <li>
        <button
          onClick={() => setActiveTab("tab3")}
          className={`flex justify-center items-center gap-2 px-6 py-3 text-sm rounded-[16px] transition-all duration-300 ease-in-out ${
            activeTab === "tab3"
              ? "bg-[#F4F7F8] text-jeicy-action font-bold shadow-sm"
              : "text-slate-500 font-medium hover:text-jeicy-midnight hover:bg-gray-50"
          }`}
        >
          <Share2 size={18} className={activeTab === "tab3" ? "text-jeicy-action" : "text-slate-400"} /> 
          Integraciones
        </button>
      </li>
    )}

  </ul>
</div>

      {openModalDeleteUser && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-[1000]"
          onClick={() => setOpenModalDeleteUser(false)} // Cierra el modal al hacer clic en el fondo
        >
          <div
            id="popup-modal"
            tabIndex="-1"
            className="relative w-full max-w-md bg-white rounded-lg shadow-lg p-6 dark:bg-gray-700"
            onClick={(e) => e.stopPropagation()} // Evita que el modal se cierre si se hace clic dentro
          >
            <button
              type="button"
              className="absolute top-3 right-3 text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 dark:hover:bg-gray-600 dark:hover:text-white"
              onClick={() => setOpenModalDeleteUser(false)}
            >
              <svg
                className="w-4 h-4"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 14 14"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M1 1l6 6m0 0l6 6M7 7l6-6M7 7l-6 6"
                />
              </svg>
            </button>

            <div className="p-4 text-center">
              <svg
                className="mx-auto mb-4 text-gray-400 w-12 h-12 dark:text-gray-200"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 20 20"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M10 11V6m0 8h.01M19 10a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>
              {selectUserDelete && (
                <div className=" flex  justify-center gap-1 mb-4 items-center">
                  <p className=" text-base font-normal text-gray-500">
                    Desea eliminar el usuario
                  </p>
                  <p className="font-semibold text-base text-gray-700">
                    {selectUserDelete.nombre}
                  </p>
                </div>
              )}

              <button
                type="button"
                className="text-white bg-red-600 hover:bg-red-800 focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 font-medium rounded-lg text-sm inline-flex items-center px-5 py-2.5 text-center"
                onClick={() => handleDeleteUsuario(selectUserDelete)}
              >
                Si, Eliminar
              </button>
              <button
                type="button"
                className="py-2.5 px-5 ml-3 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700"
                onClick={() => setOpenModalDeleteUser(false)}
              >
                No, Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {(() => {
        switch (activeTab) {
          case "tab1":
  return (
    <div className="animate-in fade-in duration-500">
      {/* Contenedor Principal con el ADN de Jeicy */}
      <div className="grid grid-cols-1 lg:grid-cols-3 bg-white rounded-[32px] shadow-sm border border-gray-100 overflow-hidden">
        
        {/* COLUMNA IZQUIERDA: Identidad Visual (Sidebar interno) */}
        <div className="bg-[#F9FAFB] p-8 lg:p-10 flex flex-col items-center border-b lg:border-b-0 lg:border-r border-gray-100">
          <div className="relative group">
            <div className={`relative w-40 h-40 bg-jeicy-midnight rounded-[2.5rem] flex items-center justify-center overflow-hidden transition-all duration-300 group-hover:scale-105 shadow-xl ${isUploading ? "opacity-50 blur-sm" : ""}`}>
              {photoURL ? (
                <img className="w-full h-full object-cover" src={photoURL} alt="Profile" />
              ) : (
                <span className="text-white text-4xl font-extrabold tracking-tighter">
                  {nombreEmpresa?.substring(0, 2).toLowerCase()}.
                </span>
              )}
              
              {isUploading && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-8 h-8 border-4 border-jeicy-blue border-t-transparent rounded-full animate-spin"></div>
                </div>
              )}
            </div>

            {role !== "subUsuario" && !isUploading && (
              <label htmlFor="profileImgInput" className="absolute -bottom-2 -right-2 p-3 bg-jeicy-action text-white rounded-2xl shadow-lg hover:scale-110 active:scale-90 transition-all duration-300 cursor-pointer">
                <FaUserEdit size={18} />
                <input id="profileImgInput" type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
              </label>
            )}
          </div>

          <h2 className="mt-8 text-2xl font-extrabold text-jeicy-midnight text-center">{nombreEmpresa}</h2>
          
          {/* Info Badge Cards (Identificador, Correo, Password) */}
          <div className="mt-8 w-full space-y-3">
            {[
              { label: 'Identificador', value: identificador },
              { label: 'Correo', value: correo },
              { label: 'Password', value: password }
            ].map((item, i) => (
              <div key={i} className="flex flex-col p-4 bg-white rounded-2xl border border-gray-50 shadow-sm">
                <span className="text-[10px] font-extrabold text-slate-400 tracking-widest uppercase mb-1">{item.label}</span>
                <span className="text-sm font-semibold text-jeicy-midnight truncate">{item.value}</span>
              </div>
            ))}
          </div>
          
          {error && <p className="mt-4 text-xs font-bold text-red-500 bg-red-50 p-2 rounded-lg w-full text-center">{error}</p>}
        </div>

        {/* COLUMNA DERECHA: Formulario de Información */}
        <div className="lg:col-span-2 p-8 lg:p-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
            <div>
              <h1 className="text-3xl font-extrabold text-jeicy-midnight tracking-tight">Información de Perfil</h1>
              <p className="text-slate-500 font-medium">Gestiona los detalles de tu cuenta y redes sociales.</p>
            </div>
            
            {role !== "subUsuario" && (
              <div className="flex gap-3">
                {!editable ? (
                  <button 
                    onClick={() => handleEditClick(nombre, nombreEmpresa, telefono, direccion, nit, Rinstagram, Rtiktok, Rfacebook)}
                    className="flex items-center gap-2 bg-jeicy-action text-white px-6 py-3 rounded-2xl font-bold transition-all duration-300 hover:-translate-y-1 hover:shadow-lg active:scale-95"
                  >
                    <FaUserEdit /> Editar Perfil
                  </button>
                ) : (
                  <>
                    <button onClick={handleSaveClick} className="bg-jeicy-action text-white px-6 py-3 rounded-2xl font-bold hover:shadow-lg active:scale-95 transition-all">
                      Guardar
                    </button>
                    <button onClick={handleCancelClick} className="bg-slate-100 text-slate-500 px-6 py-3 rounded-2xl font-bold hover:bg-slate-200 active:scale-95 transition-all">
                      Cancelar
                    </button>
                  </>
                )}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Input Groups */}
            <div className="space-y-2">
              <label className="text-[11px] font-extrabold text-slate-400 tracking-widest ml-1">NOMBRE USUARIO</label>
              <input 
                type="text" 
                value={!editable ? nombre : NOMBRE} 
                onChange={(e) => setNOMBRE(e.target.value)}
                disabled={!editable}
                className={`w-full px-5 py-4 rounded-2xl font-semibold outline-none transition-all duration-300 ${editable ? 'bg-white border-2 border-jeicy-blue' : 'bg-[#F9FAFB] border-2 border-transparent text-slate-600'}`}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-extrabold text-slate-400 tracking-widest ml-1">NOMBRE EMPRESA</label>
              <input 
                type="text" 
                value={!editable ? nombreEmpresa : NombreEmpresa} 
                onChange={(e) => setNombreEmpresa(e.target.value)}
                disabled={!editable}
                className={`w-full px-5 py-4 rounded-2xl font-semibold outline-none transition-all duration-300 ${editable ? 'bg-white border-2 border-jeicy-blue' : 'bg-[#F9FAFB] border-2 border-transparent text-slate-600'}`}
              />
            </div>

            <div className="md:col-span-2 space-y-2">
              <label className="text-[11px] font-extrabold text-slate-400 tracking-widest ml-1">DIRECCIÓN</label>
              <input 
                type="text" 
                value={!editable ? direccion : Direccion} 
                onChange={(e) => setDireccion(e.target.value)}
                disabled={!editable}
                className={`w-full px-5 py-4 rounded-2xl font-semibold outline-none transition-all duration-300 ${editable ? 'bg-white border-2 border-jeicy-blue' : 'bg-[#F9FAFB] border-2 border-transparent text-slate-600'}`}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-extrabold text-slate-400 tracking-widest ml-1">NÚMERO TELÉFONO</label>
              <input 
                type="text" 
                value={!editable ? telefono : Telefono} 
                onChange={(e) => setTelefono(e.target.value)}
                disabled={!editable}
                className={`w-full px-5 py-4 rounded-2xl font-semibold outline-none transition-all duration-300 ${editable ? 'bg-white border-2 border-jeicy-blue' : 'bg-[#F9FAFB] border-2 border-transparent text-slate-600'}`}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-extrabold text-slate-400 tracking-widest ml-1">NIT</label>
              <input 
                type="number" 
                value={!editable ? nit : Nit} 
                onChange={(e) => setNit(e.target.value)}
                disabled={!editable}
                className={`w-full px-5 py-4 rounded-2xl font-semibold outline-none transition-all duration-300 ${editable ? 'bg-white border-2 border-jeicy-blue' : 'bg-[#F9FAFB] border-2 border-transparent text-slate-600'}`}
              />
            </div>
          </div>

          {/* Social Section */}
          <div className="mt-12 pt-8 border-t border-gray-100">
            <h3 className="text-xs font-extrabold text-jeicy-midnight tracking-widest mb-6 uppercase">Redes Sociales</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
               {/* Inputs simplificados para redes */}
               {[
                 { label: 'Instagram', val: !editable ? Rinstagram : RInstagram, change: (e) => setRInstagram(e.target.value) },
                 { label: 'Facebook', val: !editable ? Rfacebook : RFacebook, change: (e) => setRFacebook(e.target.value) },
                 { label: 'TikTok', val: !editable ? Rtiktok : RTiktok, change: (e) => setRTiktok(e.target.value) }
               ].map((soc, i) => (
                 <div key={i} className="space-y-2">
                    <label className="text-[10px] font-extrabold text-slate-400 ml-1">{soc.label.toUpperCase()}</label>
                    <input 
                      type="text" 
                      value={soc.val} 
                      onChange={soc.change}
                      disabled={!editable}
                      className={`w-full px-4 py-3 text-sm rounded-xl font-medium outline-none transition-all ${editable ? 'bg-white border border-jeicy-blue shadow-sm' : 'bg-[#F9FAFB] border border-transparent text-slate-500'}`}
                    />
                 </div>
               ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
          case "tab2":
  return (

<div className="w-full block text-left animate-in fade-in duration-500">
  {/* 🔹 Contenedor Principal Jeicy (Protegido contra estiramientos) */}
  <div className="w-full bg-white rounded-[32px] shadow-sm border border-gray-50 p-8 lg:p-10 mx-auto">
    
    {/* 🔹 1. Header de la Sección */}
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10 pb-8 border-b border-gray-50 w-full">
      
      {/* Textos protegidos */}
      <div className="flex-1 text-left">
        <h1 className="text-3xl font-extrabold text-jeicy-midnight tracking-tight m-0">
          Administración de Usuarios
        </h1>
        <p className="text-slate-500 font-medium mt-1 m-0">
          Controla accesos, roles y estados bajo tu cuenta principal.
        </p>
      </div>
      
      {/* Contenedor de Botones (shrink-0 garantiza que ocupe solo lo necesario) */}
      <div className="shrink-0">
        <div className="flex flex-wrap items-center gap-3">
          
          {/* Botón Exportar */}
          <button
            onClick={() => exportarUsuariosAExcel(usuarios)}
            className="inline-flex justify-center items-center gap-2 px-6 py-3 bg-[#F9FAFB] hover:bg-gray-100 text-slate-600 hover:text-jeicy-midnight rounded-[16px] font-bold transition-all duration-300 active:scale-95"
          >
            <FiDownload size={18} />
            <span>Exportar</span>
          </button>

          {/* Botón Añadir Usuario */}
          <button
            onClick={handleOpenModalUser}
            className="inline-flex justify-center items-center gap-2 px-6 py-3 bg-jeicy-action hover:bg-[#0D6B79] text-white rounded-[16px] font-extrabold shadow-md hover:-translate-y-0.5 active:scale-95 transition-all duration-300"
          >
            <FiPlus size={20} />
            <span>Añadir Usuario</span>
          </button>

        </div>
      </div>
    </div>

    {/* 🔹 2. Controles: Búsqueda y Filtros */}
    <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8 w-full">
      <div className="relative w-full md:w-96 group">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-jeicy-blue transition-colors">
          <IoSearchOutline size={20} />
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar usuario..."
          className="w-full pl-12 pr-4 py-3.5 bg-[#F9FAFB] border border-transparent rounded-[16px] text-slate-700 font-medium focus:bg-white focus:border-jeicy-blue outline-none transition-all duration-300"
        />
      </div>

      <button className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#F9FAFB] hover:bg-gray-100 text-slate-600 rounded-[16px] font-bold transition-all duration-300 active:scale-95">
        <IoFunnelOutline size={18} />
        <span>Filtrar</span>
      </button>
    </div>

    {/* 🔹 3. Tabla Minimalista */}
    <div className="overflow-x-auto w-full">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-gray-100">
            <th className="py-4 px-6 text-[10px] font-extrabold text-slate-400 tracking-widest uppercase">Nombre</th>
            <th className="py-4 px-6 text-[10px] font-extrabold text-slate-400 tracking-widest uppercase">Fecha Creación</th>
            <th className="py-4 px-6 text-[10px] font-extrabold text-slate-400 tracking-widest uppercase">Correo</th>
            <th className="py-4 px-6 text-[10px] font-extrabold text-slate-400 tracking-widest uppercase">Rol</th>
            <th className="py-4 px-6 text-[10px] font-extrabold text-slate-400 tracking-widest uppercase text-center">Estado</th>
            <th className="py-4 px-6 text-[10px] font-extrabold text-slate-400 tracking-widest uppercase text-right">Acción</th>
          </tr>
        </thead>
        <tbody>
          {currentUsers.map((user) => (
            <tr
              key={user.id}
              className="border-b border-gray-50 hover:bg-[#F9FAFB]/50 transition-colors duration-300 group"
            >
              <td className="py-5 px-6 font-bold text-jeicy-midnight whitespace-nowrap">
                {user.nombre}
              </td>
              <td className="py-5 px-6 font-medium text-slate-500">
                {user.fechaCreacion}
              </td>
              <td className="py-5 px-6 font-medium text-slate-500">
                {user.correo}
              </td>
              <td className="py-5 px-6 font-medium text-slate-500">
                {user.rolUsuario}
              </td>
              <td className="py-5 px-6 text-center">
                <span
                  className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-xs font-bold border ${
                    user.estado === "Inactivo"
                      ? "border-red-200 text-red-500 bg-red-50/50"
                      : "border-green-200 text-green-500 bg-green-50/50"
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full mr-2 ${user.estado === "Inactivo" ? "bg-red-500" : "bg-green-500"}`}></span>
                  {user.estado}
                </span>
              </td>
              <td className="py-5 px-6 text-right space-x-4">
                <button
                  onClick={() => handleOpenEditUser(user)}
                  className="text-sm font-bold text-slate-400 hover:text-jeicy-action transition-colors duration-300"
                >
                  Editar
                </button>
                <button
                  onClick={() => HandleOpenModalDelete(user)}
                  className="text-sm font-bold text-slate-400 hover:text-red-500 transition-colors duration-300"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {/* 🔹 4. Paginación Jeicy */}
    <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-50 w-full">
      <p className="text-sm font-medium text-slate-400 m-0">
        Página <span className="font-bold text-jeicy-midnight">{currentPage}</span> de <span className="font-bold text-jeicy-midnight">{totalPages}</span>
      </p>
      <div className="flex items-center gap-2">
        <button
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
          className={`inline-flex px-5 py-2.5 rounded-[16px] font-bold text-sm transition-all duration-300 ${
            currentPage === 1
              ? "text-slate-300 bg-transparent cursor-not-allowed"
              : "text-slate-600 bg-[#F9FAFB] hover:bg-gray-100 hover:text-jeicy-midnight active:scale-95"
          }`}
        >
          Anterior
        </button>
        <button
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={`inline-flex px-5 py-2.5 rounded-[16px] font-bold text-sm transition-all duration-300 ${
            currentPage === totalPages
              ? "text-slate-300 bg-transparent cursor-not-allowed"
              : "text-slate-600 bg-[#F9FAFB] hover:bg-gray-100 hover:text-jeicy-midnight active:scale-95"
          }`}
        >
          Siguiente
        </button>
      </div>
    </div>

  </div>
</div>



    
  );
             case "tab3":
  return (
    <div className="animate-in fade-in duration-500">
      
      {/* 🔹 Header de la Sección (Opcional pero recomendado para dar contexto) */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-jeicy-midnight tracking-tight">
          Integraciones del Sistema
        </h1>
        <p className="text-slate-500 font-medium mt-1">
          Amplía las capacidades de tu cuenta conectando servicios externos.
        </p>
      </div>

      {/* 🔹 Contenedor Principal Jeicy */}
      <div className="bg-white rounded-[32px] shadow-sm border border-gray-50 p-8 lg:p-10">
        
        {/* Componente Tabs adaptado al Framework Jeicy */}
        <Tabs
          tabs={tabsConfig}
          defaultActiveTab={0}
          
          /* 1. Clases para el Tab Activo (Efecto presionado/píldora) */
          activeTabClasses="bg-[#F4F7F8] text-jeicy-action font-bold shadow-sm rounded-[16px] px-6 py-3 transition-all duration-300"
          
          /* 2. Clases para los Tabs Inactivos (Si tu componente lo soporta) */
          inactiveTabClasses="text-slate-500 font-medium hover:text-jeicy-midnight hover:bg-gray-50 rounded-[16px] px-6 py-3 transition-all duration-300"
          
          /* 3. Clases para el Contenedor de los Tabs (La burbuja exterior) */
          containerClasses="inline-flex flex-wrap items-center gap-1 p-1.5 bg-white border border-gray-100 rounded-[24px] shadow-sm mb-8"
        />
        
      </div>
    </div>
  );
          default:
            return <div>Selecciona una pestaña</div>;
        }
      })()}
    </Layout>
  );
}

export default PerfilUser;
