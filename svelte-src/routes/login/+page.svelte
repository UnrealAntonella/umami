<script>
  import { goto } from '$app/navigation';
  import Logo from '@/lib/components/Logo.svelte';
  import { setClientAuthToken } from '@/lib/client';

  let username = '';
  let password = '';
  let error = null;
  let loading = false;

  async function handleSubmit() {
    loading = true;
    error = null;

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Login failed');
      }

      const { token, user } = await response.json();

      setClientAuthToken(token);
      // setUser(user); // I will handle this with a store later

      await goto('/dashboard');
    } catch (e) {
      error = e.message;
    } finally {
      loading = false;
    }
  }
</script>

<div class="page">
  <div class="login">
    <div class="icon">
      <Logo />
    </div>
    <div class="title">umami</div>
    <form class="form" on:submit|preventDefault={handleSubmit}>
      {#if error}
        <div class="error">{error}</div>
      {/if}
      <div class="form-row">
        <label for="username">Username</label>
        <input type="text" id="username" bind:value={username} required />
      </div>
      <div class="form-row">
        <label for="password">Password</label>
        <input type="password" id="password" bind:value={password} required />
      </div>
      <div class="form-buttons">
        <button type="submit" class="button" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </div>
    </form>
  </div>
</div>

<style>
  .page {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100vh;
    background: var(--base75);
  }

  .login {
    width: 400px;
    margin: auto;
    transform: translateY(-25%);
  }

  .form {
    display: flex;
    flex-direction: column;
    margin: 0 auto;
    width: 300px;
  }

  .title {
    font-size: 24px;
    font-weight: 700;
    text-align: center;
    margin: 30px 0;
  }

  .icon {
    width: 100%;
    text-align: center;
  }

  .icon :global(svg) {
    width: 32px;
    height: 32px;
  }

  .button {
    flex: 1;
    justify-content: center;
  }

  .error {
    color: red;
    text-align: center;
    margin-bottom: 10px;
  }

  .form-row {
    margin-bottom: 10px;
  }

  .form-buttons {
    margin-top: 10px;
  }
</style>
