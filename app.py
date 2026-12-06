from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/calculate', methods=['POST'])
def calculate():
    data = request.get_json()
    expression = data.get('expression', '')
    
    # Nettoyage et sécurité basique pour n'autoriser que les caractères mathématiques sûrs
    allowed_chars = set("0123456789+-*/.() ")
    if not all(c in allowed_chars for c in expression):
        return jsonify({'result': 'Erreur'})

    try:
        # Évaluation sécurisée de l'expression arithmétique
        result = eval(expression)
        return jsonify({'result': result})
    except ZeroDivisionError:
        return jsonify({'result': 'Division par zéro'})
    except Exception:
        return jsonify({'result': 'Erreur'})

if __name__ == '__main__':
    app.run(debug=True, port=5000)
