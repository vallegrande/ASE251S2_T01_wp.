from flask import Flask, render_template

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/origen')
def origen():
    return render_template('origen.html')

@app.route('/mision-y-vision')
def mision_vision():
    # Asegúrate de que el archivo se llame mision.html en tu carpeta templates
    return render_template('mision.html')

@app.route('/convocatorias')
def convocatorias():
    return render_template('convocatorias.html')

@app.route('/produccion.html')
def produccion():
    return render_template('produccion.html')

# ESTO SIEMPRE AL FINAL
if __name__ == '__main__':
    app.run(debug=True)