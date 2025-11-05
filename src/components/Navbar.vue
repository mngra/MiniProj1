<template>
  <nav class="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top bg-body-tertiary">
    <div class="container-fluid">
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarTogglerDemo01" aria-controls="navbarTogglerDemo01" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarTogglerDemo01">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <RouterLink to="/" class="nav-link">Quem sou eu?</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink to="/oquefaco" class="nav-link">O que faço?</RouterLink>
          </li>
          <li class="nav-item">
                <RouterLink to="/hobbies" class="nav-link">Hobbies</RouterLink>          
          </li>
        </ul>
      </div>
    </div>
  </nav> 
</template>
<style lang="css" scoped>
  .router-link-active{ font-weight:bold}
</style>
