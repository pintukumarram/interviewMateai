from app.extensions.database import db


class User(db.Model):
    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True)

    full_name = db.Column(
        db.String(100),
        nullable=False
    )

    email = db.Column(
        db.String(120),
        unique=True,
        nullable=False
    )

    password = db.Column(
        db.String(255),
        nullable=False
    )

    created_at = db.Column(
        db.DateTime,
        server_default=db.func.now()
    )

    resumes = db.relationship(
    "Resume",
    backref="user",
    lazy=True,
    cascade="all, delete-orphan"
)

    def __repr__(self):
        return f"<User {self.email}>"