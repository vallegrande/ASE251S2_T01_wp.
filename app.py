from flask import Flask, render_template

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/origen')
def origen():
    return render_template('origen.html')

@app.route('/mision-y-vision') # Esta es la URL de la barra del navegador
def mision(): # Este es el 'endpoint' que busca url_for
    return render_template('mision.html')

@app.route('/convocatorias')
def convocatorias():
    return render_template('convocatorias.html')

@app.route('/produccion.html')
def produccion():
    return render_template('produccion.html')

@app.route('/recetas.html')
def recetas():
    return render_template('recetas.html')

# ESTO SIEMPRE AL FINAL
if __name__ == '__main__':
    app.run(debug=True)