/* BE SYSTEM · conexión a la base de BeGrow.
   La llave de aquí es la pública: solo deja entrar con usuario y contraseña.
   La llave secreta (service_role) nunca va en estos archivos. */
window.BE_NUBE = {
  url: 'https://cnoxwwgqtouetrywcuug.supabase.co',      // https://xxxx.supabase.co
  llave: 'sb_publishable_SzXkOhADCVB0NvUlib2-rQ_fpmTA6am',    // llave pública (anon / publishable)
  dominio: 'besystem.example.com'   // los usuarios son <empresa>@dominio; no es un correo real
};
