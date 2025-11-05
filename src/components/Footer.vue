<template>
  <footer class="bg-dark text-white pt-4 pb-3">
        <div class="container">
            <!-- Estrutura Flex para responsividade:
                 - Mobile: flex-column, conteúdo centralizado (justify-content-center)
                 - Desktop: flex-row, conteúdo distribuído (justify-content-sm-between) -->
            <div class="d-flex flex-column flex-sm-row justify-content-center justify-content-sm-between align-items-center pt-3 border-top border-secondary">
                
                <!-- Copyright -->
                <p class="mb-2 mb-sm-0 text-center text-sm-start small opacity-75">&copy; 2025 Mário Nogueira. Desenvolvido com Bootstrap 5.</p>
                
                <!-- Lista de Redes Sociais -->
                <ul class="list-unstyled d-flex mb-0">
                    <li class="ms-3">
                        <a class="text-white opacity-75 transition-opacity duration-300 hover:opacity-100" href="https://www.linkedin.com" aria-label="LinkedIn"><i class="bi bi-linkedin"></i></a>
                    </li>
                    <li class="ms-3">
                        <a class="text-white opacity-75 transition-opacity duration-300 hover:opacity-100" href="https://github.com/mngra" aria-label="GitHub"><i class="bi bi-github"></i></a>
                    </li>
                    <li class="ms-3">
                        <a class="text-white opacity-75 transition-opacity duration-300 hover:opacity-100" href="https://www.instagram.com/" aria-label="Instagram"><i class="bi bi-instagram"></i></a>
                    </li>
                    <li class="ms-3">
                        <a class="text-white opacity-75 transition-opacity duration-300 hover:opacity-100" href="https://www.facebook.com" aria-label="Facebook"><i class="bi bi-facebook"></i></a>
                    </li>
                    <li class="ms-3">
                        <a class="text-white opacity-75 transition-opacity duration-300 hover:opacity-100" href="https://x.com/" aria-label="Twitter"><i class="bi bi-twitter-x"></i></a>
                    </li>
                </ul>
            </div>
        </div>
    </footer>
</template>
