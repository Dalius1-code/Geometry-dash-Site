from flask import Flask, render_template

app = Flask(__name__)

@app.route("/")
def index():
    return render_template("index.html", active="home")

@app.route("/about")
def about():
    return render_template("about.html", active="about")

@app.route("/gameplay")
def gameplay():
    return render_template("gameplay.html", active="gameplay")

@app.route("/history")
def history():
    return render_template("history.html", active="history")

@app.route("/tips")
def tips():
    return render_template("tips.html", active="tips")

@app.route("/Bloodbath")
def Bboodbath():
    return render_template("bloodbath.html", active="Bloodbath")

@app.route("/Firework")
def firework():
    return render_template("firework.html", active="Firework")

@app.route("/KOCMOC")
def kocmoc():
    return render_template("kocmoc.html", active="KOCMOC")

@app.route("/Mayhem")
def mayhem():
    return render_template("mayhem.html", active="Mayhem")

@app.route("/SWI")
def swi():
    return render_template("SWI.html", active="SWI")

@app.route("/Apocalyptic Trilogy")
def apocalyptic_trilogy():
    return render_template("apocalyptic_trilogy.html", active="Apocalyptic Trilogy")

@app.route("/Kyouki")
def kyouki():
    return render_template("kyouki.html", active="Kyouki")


if __name__ == "__main__":
    app.run(debug=True)