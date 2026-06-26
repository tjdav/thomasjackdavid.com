import { defineConfig } from 'coralite'

export default defineConfig({
  pages: './src/pages',
  components: './src/components',
  public: './public',
  output: './dist',
  mode: process.env.NODE_ENV === 'development' ? 'development' : 'production'
})
